// menuData.js (optional separate file)
const menuData = [
  {
    title: "Home",
    path: "/",
  },
  {
    title: "Tutorials",
    path: "/tutorials",
    subItems: [
      { title: "Web Development", path: "/services/web" },
      { title: "SEO", path: "/services/seo" },
    ],
  },
  {
    title: "Interview Prep",
    path: "/interview-prep",
    subItems: [
      { title: "React JS", path: "/interview-prep?topic=react" },
      { title: "JavaScript", path: "/interview-prep?topic=javascript" },
      { title: "Redux", path: "/interview-prep?topic=redux" },
      { title: "TypeScript", path: "/interview-prep?topic=typescript" },
      { title: "Github", path: "/interview-prep?topic=github" },
      { title: "CSS", path: "/interview-prep?topic=css" },
      { title: "HTML", path: "/interview-prep?topic=html" },
      { title: "Coding", path: "/interview-prep?topic=coding" },
      { title: "Miscellaneous", path: "/interview-prep?topic=miscellaneous" },
       { title: "Other", path: "/interview-prep?topic=other" },
    ],
  },
];

export default menuData;

