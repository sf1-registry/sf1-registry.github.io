// cargo add oxisynth --features sf3
// cargo add ureq hound
use std::io::Cursor;

use oxisynth::{MidiEvent, SoundFont, Synth};

const URL: &str =
    "https://cdn.jsdelivr.net/npm/@sf1/soundfonts@1.3.0/instruments/acoustic-piano.sf3";

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let file = ureq::get(URL).call()?.body_mut().read_to_vec()?;
    let font = SoundFont::load(&mut Cursor::new(file)).map_err(|_| "not a SoundFont")?;

    let mut synth = Synth::default();
    synth.add_font(font, true);
    synth.send_event(MidiEvent::NoteOn { channel: 0, key: 60, vel: 100 })?;

    // Two seconds as a WAV file
    let spec = hound::WavSpec {
        channels: 2,
        sample_rate: 44100,
        bits_per_sample: 32,
        sample_format: hound::SampleFormat::Float,
    };
    let mut wav = hound::WavWriter::create("piano.wav", spec)?;
    for _ in 0..2 * 44100 {
        let (left, right) = synth.read_next();
        wav.write_sample(left)?;
        wav.write_sample(right)?;
    }
    wav.finalize()?;
    Ok(())
}
