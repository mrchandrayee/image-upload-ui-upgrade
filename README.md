# Image Upload UI Upgrade

A runnable HTML/CSS/JavaScript reconstruction of the supplied 15.73-second screen recording.

## Video content recreated
- Heading: IMAGE UPLOAD UI UPGRADE
- Subtitle: HTML | CSS | JS
- BASIC IMAGE UPLOAD: click-to-upload card, drag-and-drop hint, Choose File button.
- PREMIUM IMAGE UPLOAD: drag-and-drop area, upload/cloud illustration, Choose File button and PNG/JPG/GIF up to 10MB hint.
- Selected-file row with thumbnail, filename, status, progress bar and remove control.
- Footer: FOLLOW FOR MORE UI INSPIRATION.

## Functionality
- Choose an image using either file picker.
- Drag and drop an image onto either upload area.
- Validate image MIME type and 10MB maximum size.
- Preview the selected image and display its filename.
- Remove the selected image and reset the control.
- Premium version shows an animated upload progress simulation.

## Run locally
No dependencies or build step required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000

## Important backend note
The recording demonstrates a front-end upload interaction only. The Premium progress bar in this project is simulated in the browser; no file is sent to a server or cloud storage. To make uploads persistent, connect the UI to an upload API or storage provider.

## Source extraction note
The editor panes visible at the bottom of the video are too small to read every original line accurately. This project is a functional reconstruction of the visible UI, text and behavior, not a byte-for-byte extraction of the video's original source code.
