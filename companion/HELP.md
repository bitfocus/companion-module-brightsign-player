# BrightSign Player

Controls a BrightSign player by sending it text commands over UDP.
The player has to be set up to listen for them, in one of two ways.

## With BrightAuthor

Give your presentation UDP events for the commands you want, and use the **Custom command** action to send them.
The text must match the event exactly.
Set the UDP port of the connection to the receiver port in the presentation's settings.

## With the script

[autorun.brs](https://github.com/bitfocus/companion-module-brightsign-player/blob/master/support/autorun.brs) lets the player play files on request, without a presentation.

1. Download the script and open it in a text editor.
2. Check the settings at the top. `udpPortReceive` must match the UDP port of the connection. Set `ManualIp=true` and fill in the addresses to use a fixed IP address.
3. Put the script on the player's storage card, next to your media files. Keep the name `autorun.brs`.
4. Restart the player.

## Actions

| Action                            | What it does with the script                              |
| --------------------------------- | --------------------------------------------------------- |
| Play and freeze                   | Plays a file and holds the last frame                     |
| Play and clear                    | Plays a file and then clears the screen                   |
| Loop                              | Repeats a file                                            |
| Loop seamless (no audio in video) | Repeats a video without a gap                             |
| Pause, Resume                     | Pauses and continues playback                             |
| Stop and freeze, Stop and clear   | Stops playback                                            |
| Check if file is present          | Selects a file, so that Play without a file name plays it |
| Set Volume in percentage          | Sets the volume from 0 to 100                             |
| Reboot                            | Restarts the player                                       |
| Custom command                    | Sends any text, to a presentation or a script             |

The script also accepts part of a file name, and plays the first match.
File names and custom commands can contain variables.

## Limits

- UDP doesn't confirm delivery, so the connection shows OK even when the player is off.
- The connection sends to one address. To control several players, add a connection for each.
