// menuData.js
const menuData = [
  {
    title: "Home",
    path: "/",
  },
  {
    title: "Tutorials",
    path: "/tutorials",
    subItems: [
      { title: "Data Structures & Algorithms", path: "/tutorials/dsa" },
      { title: "System Design Basics", path: "/tutorials/system-design" },
      { title: "Database Management Systems", path: "/tutorials/dbms" },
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
    ],
  },
];

export default menuData;
