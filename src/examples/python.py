# pip install tinysoundfont
import time
from urllib.request import urlopen

import tinysoundfont

URL = "https://cdn.jsdelivr.net/npm/@sf1/soundfonts@1.2.0/instruments/acoustic-piano.sf3"

synth = tinysoundfont.Synth()
piano = synth.sfload(urlopen(URL).read())
synth.program_select(0, piano, 0, 0)

synth.start()
synth.noteon(0, 60, 100)
time.sleep(2)
