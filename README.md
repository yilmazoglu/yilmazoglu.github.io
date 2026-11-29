# yilmazoglu.github.io

Personal academic website of Elif Yılmazoğlu Kırtışoğlu, published at https://yilmazoglu.github.io with GitHub Pages.

## What is here

| File | What it is |
| --- | --- |
| `index.html` | The whole website: one page with Research, Publications, Teaching and Contact. |
| `elif.jpg`, `elif-head.jpg` | Portrait (computer layout) and head-and-shoulders crop (phone layout). |
| `Elif_Yilmazoglu_Kirtisoglu_CV.pdf` | The CV that the "CV" links open. |
| `_cv/cv.html` | Source of the CV PDF. Not published. |
| `_cv/render-cv.js` | Turns `_cv/cv.html` into the PDF. Not published. |
| `favicon.svg` | Browser tab icon. |

## Common updates

- **Add a publication:** in `index.html`, copy an existing `<li class="pub" ...>` block in the right group (journal articles, book chapter, in progress, presentations) and edit it. `data-themes` sets which research themes it belongs to (`t1` AI and technology, `t2` STEM and self-regulation, `t3` informal learning, `t4` curriculum and sustainability). The filter counts update by themselves.
- **Update the CV:** edit `_cv/cv.html`, then run `node _cv/render-cv.js` from the repository root to rebuild the PDF.

Changes go live a minute or two after they are pushed to `main`.
