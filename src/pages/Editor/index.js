import { Editor } from "@monaco-editor/react";

function EditorHTML() {
  const editorRef = useRef(null);

  function handleEditorDidMount(editor, monaco) {
    editorRef.current = editor;
  }

  function showValue() {
    alert(editorRef.current.getValue());
  }

  return (
    <Editor
      height="90vh"
      language="javascript"
      defaultValue="// some comment"
    />
  );
}

export default EditorHTML;
