import React from 'react';

import dynamic from 'next/dynamic';
const SunEditor = dynamic(() => import('suneditor-react'), { ssr: false });

import 'suneditor/dist/css/suneditor.min.css';
const SunEditorDynamic = () => {
  value = { body };
  setOptions = {
    height: 300,
    buttonList: [
      ['template'],
      ['undo', 'redo'],
      [
        'font',
        'fontSize',
        'formatBlock',
        'align',
        'bold',
        'underline',
        'italic',
      ],
      ['list'],
      ['image'],
      ['video'],
      ['link'],
      ['table'],
      ['horizontalRule'],
      ['showBlocks'],
      ['codeView'],
      ['hiliteColor'],
      ['fontColor'],
      ['fullScreen'],
      ['preview'],
    ], // Other option	}}      />
  };
};
export default SunEditorDynamic;
