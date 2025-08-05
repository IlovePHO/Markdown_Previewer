const e = React.createElement;

const initialMarkdown = `# Heading 1
## Heading 2

[Link to FreeCodeCamp](https://www.freecodecamp.org)

Inline code: \`console.log('Hello World')\`

\`\`\`
function example() {
  return 'Code block';
}
\`\`\`

- List item 1
- List item 2

> This is a blockquote.

![FreeCodeCamp Logo](https://cdn.freecodecamp.org/testable-projects-fcc/images/fcc_secondary.svg)

**Bold text**
`;

class MarkdownPreviewer extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      markdown: initialMarkdown
    };
    this.handleChange = this.handleChange.bind(this);
  }

  handleChange(event) {
    this.setState({ markdown: event.target.value });
  }

  render() {
    return e('div', { id: 'markdown-previewer' }, [
      e('textarea', {
        id: 'editor',
        key: 'editor',
        value: this.state.markdown,
        onChange: this.handleChange,
      }),
      e('div', {
        id: 'preview',
        key: 'preview',
        dangerouslySetInnerHTML: { __html: marked.parse(this.state.markdown, { breaks: true }) }
      }),
    ]);
  }
}

ReactDOM.render(e(MarkdownPreviewer), document.getElementById('root'));
