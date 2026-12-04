export const toolLimitations = {
  "image-editor":
    "Image inputs are limited to 25 MB each. Apply an edit before moving to the next operation; use Undo if a crop or background change removes details you need.",
  "pdf-toolkit":
    "General PDF operations accept up to 100 MB total and 300 pages. Download a finished result before switching tasks; a different task does not automatically consume that result.",
  "compress-image":
    "Images can be up to 25 MB each. The compressor exports JPG, so transparent pixels become a solid background. Very small targets may reduce dimensions as well as quality.",
  "resize-image":
    "Choose an image up to 25 MB. Enlarging a small source adds pixels but cannot recover detail; exact output dimensions are retained when a maximum KB target is set.",
  "convert-image":
    "Conversion accepts image files up to 25 MB. Animated inputs export as still images, and converting an already damaged JPEG to PNG cannot restore lost detail.",
  "crop-image":
    "The cropper accepts images up to 25 MB. Cropped-away pixels are absent from the export, so retain the source if you may need a wider composition later.",
  "scan-pdf":
    "Each page photo can be up to 25 MB, with up to 20 pages in a scan. Corner correction straightens the page but does not turn photographed text into searchable text.",
  "sign-pdf":
    "Use a valid, unlocked PDF. A placed signature is an image or drawing, not a certificate-based digital signature; check the destination’s acceptance policy before submitting.",
  "merge-pdf":
    "PDFs and images can be combined, with 25 MB per image and 100 MB total input. Merging pages does not guarantee that the result fits a smaller portal limit.",
  "split-pdf":
    "The splitter operates on page positions in a PDF of up to 300 pages, within the 100 MB input budget. Printed page numbers can differ from file positions.",
  "compress-pdf":
    "PDF input is limited to 100 MB and 300 pages. Text-focused files may have little room to shrink; do not trade away readable stamps or signatures just to hit a target.",
  "jpg-to-pdf":
    "Each source image can be up to 25 MB. A photo becomes a PDF page, not selectable text; inspect margins and orientation after choosing the paper size.",
  "exam-photo":
    "Photo inputs can be up to 25 MB. A saved JPEG cannot replace a portal’s live-camera step, and the tool cannot decide whether your expression or framing is acceptable.",
  signature:
    "A signature scan can be up to 25 MB. Cleaning changes pixel tones, so compare faint strokes with the original before applying separate dimension or KB settings.",
  "passport-sheet":
    "Use a source photo up to 25 MB. The sheet repeats a centre-cropped image; paper dimensions, individual photo dimensions and printer scaling must be checked independently.",
  "pdf-to-image":
    "PDF input is limited to 100 MB and 300 pages. Higher rendering DPI increases memory demand; export a smaller page range if the browser cannot finish.",
  "organize-pdf":
    "Arrange PDF pages within the 100 MB and 300-page input limits. Deleting a page can remove information referenced elsewhere, so review the complete exported sequence.",
  "name-date":
    "Choose a photograph up to 25 MB. The strip changes the overall image dimensions; resize the complete result afterward if the destination specifies an exact rectangle.",
  "join-images":
    "Choose two to six images, each up to 25 MB and within the total 100 MB input budget. A combined picture is not a substitute for separate attachments when a form requests them.",
  "remove-background":
    "Portrait inputs can be up to 25 MB. Fine hair and transparent glasses may need careful edge review; the model estimates a silhouette and cannot certify application compliance.",
  "white-background":
    "Use a photo up to 25 MB with a light background connected to its edges. Border-connected colour matching can affect pale clothing and does not isolate a person like segmentation.",
};
