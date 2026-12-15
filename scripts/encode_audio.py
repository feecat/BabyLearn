"""Encode the 22.05 kHz, 16-bit mono PCM stream from generate-english-audio.ps1."""

import base64
import json
import sys
from array import array
from pathlib import Path

try:
    import lameenc
except ImportError:
    sys.exit("Install the MP3 encoder with python -m pip install lameenc")


def encode(pcm):
    samples = array("h", pcm)
    # Drop SAPI's long silent tail but leave about 118 ms after the last sound.
    end = len(samples)
    while end and abs(samples[end - 1]) < 50:
        end -= 1
    if not end:
        raise ValueError("The speech engine returned silence.")
    encoder = lameenc.Encoder()
    encoder.set_bit_rate(64)
    encoder.set_in_sample_rate(22050)
    encoder.set_channels(1)
    encoder.set_quality(2)
    return encoder.encode(samples[:end + 2599].tobytes()) + encoder.flush()


def main(directory):
    count = 0
    for line in sys.stdin:
        clip = json.loads(line)
        target = directory / Path(clip["name"]).name
        try:
            audio = encode(base64.b64decode(clip["pcm"], validate=True))
            with target.open("xb") as output:
                output.write(audio)
        except Exception as error:
            sys.exit(f"Could not generate {target.name}. {error}")
        count += 1
    print(f"Generated {count} English MP3 clips.")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
