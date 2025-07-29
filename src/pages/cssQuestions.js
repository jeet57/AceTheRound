export const cssQuestions = [
  {
    qID: 1,
    question: "css box model",
    answer: `The CSS Box Model is a fundamental concept in web design and layout. It describes how every HTML element is essentially a rectangular box that
    consists of several layers.
    
    CSS Box Model Structure - 
+-------------------------------+
|         Margin (outer)       |
|   +-----------------------+  |
|   |     Border           |   |
|   |  +-----------------+ |   |
|   |  |  Padding        | |   |
|   |  | +-------------+ | |   |
|   |  | |  Content    | | |   |
|   |  | +-------------+ | |   |
|   |  +-----------------+ |   |
|   +-----------------------+  |
+-------------------------------+


🧩 Parts of the Box Model
| Layer     | Description                                                              |
| --------- | ------------------------------------------------------------------------ |
| 'Content' | The actual content of the box (text, image, etc.)                        |
| 'Padding' | Space between the content and the border                                 |
| 'Border'  | A border that wraps around the padding and content                       |
| 'Margin'  | Space **outside** the border, separating the element from other elements |
`,
    code: `.box {
      width: 200px;
      padding: 10px;
      border: 5px solid black;
      margin: 20px;
    }
    
    The total space this element takes up:
    Total width = 200 (content) + 20 (padding) + 10 (border) + 40 (margin) = 270px
    
    To make layout simpler, you can change how width and height are calculated:
    Always set this globally to avoid layout issues:
    * {
      box-sizing: border-box;
    }`,
  },
  {
    qID: 2,
    question: "Explain CSS Flexbox and how it works",
    answer: ``,
    code: `let obj = [{id: 1, amount: 20},{id: 3, amount: 30},{id: 2, amount: 50}]
      let rslt = obj.reduce((total,{amount})=>total + amount,0)
      console.log(rslt)`,
  },
  {
    qID: 3,
    question: "",
    answer: ``,
    code: ``,
  },
];
