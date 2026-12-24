// First: curl -O https://cdn.jsdelivr.net/npm/@sf1/soundfonts@1.3.0/instruments/acoustic-piano.sf3
// Build: cc piano.c $(pkg-config --cflags --libs fluidsynth)
#include <fluidsynth.h>
#include <unistd.h>

int main(void) {
  fluid_settings_t *settings = new_fluid_settings();
  fluid_synth_t *synth = new_fluid_synth(settings);
  if (fluid_synth_sfload(synth, "acoustic-piano.sf3", 1) == FLUID_FAILED)
    return 1;
  fluid_audio_driver_t *driver = new_fluid_audio_driver(settings, synth);

  fluid_synth_noteon(synth, 0, 60, 100);
  sleep(2);

  delete_fluid_audio_driver(driver);
  delete_fluid_synth(synth);
  delete_fluid_settings(settings);
}
