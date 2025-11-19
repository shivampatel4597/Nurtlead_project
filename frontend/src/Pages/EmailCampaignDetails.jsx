import React, { useRef } from "react";
import EmailEditor from "react-email-editor";

const EmailBuilder = ({ templateJson, onSave }) => {
  const editorRef = useRef(null);

  // Load template when editor is ready
  const onReady = () => {
    if (templateJson) {
      editorRef.current.editor.loadDesign(templateJson);
    }
  };

  
  // Export final HTML + JSON
  const handleExport = () => {
    editorRef.current.editor.exportHtml((data) => {
      const { design, html } = data;

      console.log("Exported HTML:", html);
      console.log("Exported JSON:", design);

      if (onSave) {
        onSave({ html, design });
      }
    });
  };

  // Save JSON Template Only
  const saveDesign = () => {
    editorRef.current.editor.saveDesign((design) => {
      console.log("Saved JSON Design:", design);
      if (onSave) onSave({ design });
    });
  };

  // Preview Email
  const preview = () => {
    editorRef.current.editor.preview();
  };

  return (
    <div style={styles.container}>
      
      {/* Top Toolbar */}
      <div style={styles.toolbar}>
        <button style={styles.btn} onClick={preview}>Preview</button>
        <button style={styles.btn} onClick={saveDesign}>Save Template</button>
        <button style={styles.btnPrimary} onClick={handleExport}>Export Email</button>
      </div>

      {/* Unlayer Editor */}
      <div style={styles.editorWrapper}>
        <EmailEditor ref={editorRef} onReady={onReady} />
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  toolbar: {
    padding: "10px",
    background: "#f8fafc",
    borderBottom: "1px solid #e5e7eb",
    display: "flex",
    gap: "10px",
  },
  btn: {
    padding: "8px 14px",
    border: "1px solid #d1d5db",
    background: "white",
    borderRadius: "8px",
    cursor: "pointer",
  },
  btnPrimary: {
    padding: "8px 14px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  editorWrapper: {
    flex: 1,
  },
};

export default EmailBuilder;
