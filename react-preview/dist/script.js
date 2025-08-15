const defaultMarkdown = `# Heading 1
## Sub-heading 2
[Link to FreeCodeCamp](https://www.freecodecamp.org)

\`Inline code\`

\`\`\`
function helloWorld() {
  console.log("Hello, world!");
}
\`\`\`

- List item 1
- List item 2

> This is a blockquote.

![React Logo](https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg)

**Bolded text**
`;

class MarkdownPreviewer extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      markdown: defaultMarkdown };

    this.handleChange = this.handleChange.bind(this);
  }

  handleChange(event) {
    this.setState({ markdown: event.target.value });
  }

  render() {
    return /*#__PURE__*/(
      React.createElement("div", { className: "container" }, /*#__PURE__*/
      React.createElement("textarea", {
        id: "editor",
        value: this.state.markdown,
        onChange: this.handleChange }), /*#__PURE__*/

      React.createElement("div", {
        id: "preview",
        dangerouslySetInnerHTML: { __html: marked.parse(this.state.markdown, { breaks: true }) } })));



  }}


ReactDOM.render( /*#__PURE__*/React.createElement(MarkdownPreviewer, null), document.getElementById("root"));