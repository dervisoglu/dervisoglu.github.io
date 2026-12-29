# Agent Guidelines — dervisoglu.tr

Repository for Dr. Ahmet Dervişoğlu's personal academic, institutional, software, and *Bilim & Toplum* website (`https://dervisoglu.tr`), deployed via GitHub Pages (`dervisoglu/dervisoglu.github.io`).

## Non-Negotiable Safety & Privacy Rules
1. **No unapproved pushes or uploads:** NEVER run `git push`, create remote GitHub repositories, or upload/publish any local/private scientific software repository without explicit user approval.
2. **Public software only:** Only link to repositories that Dr. Dervişoğlu has explicitly made public (currently `astropen`, `dervis`, `pegasus`). Never leak private/internal tool locations, internal server hostnames/IPs/ports (`sirius`, `alghoul`, `:8050`, `:8055`, `:8765`, etc.), or credentials.
3. **Institutional boundaries:** Keep internal TRGÖZ operational schedules, GÖK-BİS shift data, EBYS memos, and student exam/grade logistics strictly off this public site. Only publish public-facing summaries, syllabi, and open outreach content.
4. **Scientific figures:** Generate any new scientific diagrams using `astropen` (`/home/ahd/Desktop/Antigravity_work/ComputingTools/astropen`, `classic` preset, crisp vector/300 DPI).

## Maintenance Commands
- Local dev server: `npm run dev` (http://127.0.0.1:4321)
- Production build check: `npm run build`
- Sync publications from ORCID + OpenAlex (+ optional `ADS_API_TOKEN`): `npm run sync:pubs`
