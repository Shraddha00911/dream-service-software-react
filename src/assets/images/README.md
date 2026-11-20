# Images

Images are explicitly imported and mapped by name in `src/components/ImageSlot.jsx`. To add an image, put the
file in this folder, import it in `ImageSlot.jsx`, and add its slot name to the `images` map. Use that name
with `<ImageSlot name="..." />` anywhere in the site. Do not scan the folder or construct image paths dynamically.
SVG files can be imported and registered the same way; they do not need to be converted to PNG. Unregistered
names show a labeled placeholder.

| File name (e.g. `logo.png`) | Where it is used |
| --- | --- |
| `logo` | Header logo |
| `trusted-1` … `trusted-5` | "Trusted by leaders" logos (ABC Home & Commercial, Clark Pest Control, J.P. McCall, Makot Service, Big Blue Bug) |
| `stat-lost-revenue` | Problem section – "~32%" card |
| `stat-dissatisfied` | Problem section – "1 in 4" card |
| `stat-ops-overhead` | Problem section – "7+ Tools" card |
| `platform-chart` | "One platform. Every handoff, handled." section |
| `icon-whatsapp`, `icon-linkedin`, `icon-facebook`, `icon-instagram` | Footer social icons |
| `appstore.png`, `playstore.png` | Footer App Store and Google Play download badges |
| `logo-quacito` | Footer "Proudly powered by" logo |
| `nitesh.jpg`, `ankit.jpeg`, `udita.png`, `rickey.jpg`, `sameer.jpg` | About Us team and advisor photos |
| `trusted-1.png` … `trusted-5.png`/`.svg` | About Us client logos |
| `Group-444.png` | Door-to-Door rep dashboard |
| `plan-price.jpg` | Door-to-Door territory planning map |
| `sell-take.jpg` | Door-to-Door field sales |
| `signed-door.jpg` | Door-to-Door scheduling and back office |
| `leadnow1.jpg` | LeadNOW lead capture cycle |
| `leadnow-clark.svg`, `leadnow-viking.png`, `leadnow-peachtree.svg`, `leadnow-big-blue-bug.svg`, `leadnow-turner.png` | LeadNOW customer logos |
| `sales-CRM-Mockup.png` | Commercial Sales hero pipeline preview |
| `sales-CRM-Mockup-1.png` | Commercial Sales pricing view |
| `route-planning-day.png` | Route Planning daily route map |
| `route-planning-optimizer.jpg` | Route Planning visual route management screen |
| `vrm-Dispatch.png` | Dispatch board weekly schedule |
| `Group-449.png` | Dispatch service setup and work orders |
| `bloghero.jpg` | Blog archive hero illustration |
| `blog-<post-slug>` | Manually imported image slot for each blog card and article |

Blog image files are intentionally not included. To add one, import the supplied file in
`src/components/ImageSlot.jsx` and add its named slot to the `images` map. Until then, the
named image slot displays a placeholder.
