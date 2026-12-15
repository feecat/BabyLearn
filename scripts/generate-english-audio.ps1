# Run on Windows with Node.js, Python (lameenc), and Microsoft Zira installed.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$questions = Join-Path $root 'js/english_questions.js'
$destination = Join-Path $root 'audio/en'

# Use the same spelling and file paths as the lesson, including capital letters.
$manifest = node -e 'const q = require(process.argv[1]); console.log(JSON.stringify(q.speechTexts.map(text => ({text, file: q.audioPath(text)}))));' $questions
if ($LASTEXITCODE -ne 0 -or !$manifest) { throw 'Node.js could not load the English speech list.' }

$seen = @{}
$missing = @(
    foreach ($entry in ($manifest | ConvertFrom-Json)) {
        if ($entry.file -notmatch '^audio/en/[a-z0-9_-]+\.mp3$' -or $seen.ContainsKey($entry.file)) {
            throw "Invalid or duplicate English audio path '$($entry.file)' for '$($entry.text)'."
        }
        $seen[$entry.file] = $true
        if (!(Test-Path -LiteralPath (Join-Path $root $entry.file) -PathType Leaf)) { $entry }
    }
)
if (!$missing.Count) {
    Write-Output "All $($seen.Count) English clips are present. No files changed."
    return
}

$voice = New-Object -ComObject SAPI.SpVoice
$zira = $voice.GetVoices('Language=409') | Where-Object { $_.GetDescription() -match '\bZira\b' } | Select-Object -First 1
if (!$zira) { throw 'Install the Microsoft Zira English (United States) speech voice in Windows.' }
$voice.Voice = $zira
$voice.Rate = -2
$null = [IO.Directory]::CreateDirectory($destination)

# One JSON line per clip keeps the pipe compatible with Windows PowerShell 5.1
# and lets a single Python process encode all clips without temporary WAV files.
Write-Output "Generating $($missing.Count) missing clips out of $($seen.Count)."
try {
    $missing | ForEach-Object {
        $text = $_.text
        $stream = New-Object -ComObject SAPI.SpMemoryStream
        $stream.Format.Type = 22  # SAFT22kHz16BitMono
        $voice.AudioOutputStream = $stream
        if ($text -cmatch '^[A-Za-z]$') {
            $null = $voice.Speak("<spell>$text</spell>", 8)  # SAPI XML
        } else {
            $null = $voice.Speak($text, 16)  # Plain text
        }
        @{
            name = [IO.Path]::GetFileName($_.file)
            pcm = [Convert]::ToBase64String($stream.GetData())
        } | ConvertTo-Json -Compress
    } | python (Join-Path $PSScriptRoot 'encode_audio.py') $destination
    if ($LASTEXITCODE -ne 0) { throw 'MP3 encoding failed. Fix the error and rerun to generate the remaining clips.' }
} finally {
    $voice.AudioOutputStream = $null
}
