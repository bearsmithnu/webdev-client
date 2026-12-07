"use client";
import { Editor, EditorContent, useEditor, useEditorState, EditorContext, EditorContextValue } from '@tiptap/react';

const PostRTEMenu = ({ editor }:
    { editor: Editor }) => {
    const editorState = useEditorState({
        editor,
        selector: ctx => {
            return {
                isBold: ctx.editor?.isActive('bold') ?? false,
                isItalic: ctx.editor?.isActive('italic') ?? false,
                isStrike: ctx.editor?.isActive('strike') ?? false,
                isHighlight: ctx.editor?.isActive('highlight') ?? false,

                isAlignLeft: ctx.editor?.isActive({ textAlign: 'left' }) ?? false,
                isAlignCenter: ctx.editor?.isActive({ textAlign: 'center' }) ?? false,
                isAlignRight: ctx.editor?.isActive({ textAlign: 'right' }) ?? false,
                isAlignJustify: ctx.editor?.isActive({ textAlign: 'justify' }) ?? false,

                isParagraph: ctx.editor?.isActive('paragraph') ?? false,
                isHeading1: ctx.editor?.isActive('heading', { level: 1 }) ?? false,
                isHeading2: ctx.editor?.isActive('heading', { level: 2 }) ?? false,
                isHeading3: ctx.editor?.isActive('heading', { level: 3 }) ?? false,
            }
        },
    })

    const activeStyle = "border border-gray-400 bg-gray-600 text-white";
    const inactiveStyle = "border rounded-xs border-gray-400 bg-gray-50";

    if (!editor) {
        return null
    }

    return (
        <div className="button-group flex flex-row gap-2 justify-between">
            <button
                onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                className={editorState.isHeading1 ? activeStyle : inactiveStyle}
            >
                H1
            </button>
            <button
                onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                className={editorState.isHeading2 ? activeStyle : inactiveStyle}
            >
                H2
            </button>
            <button
                onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                className={editorState.isHeading3 ? activeStyle : inactiveStyle}
            >
                H3
            </button>
            <button
                onClick={() => editor.chain().focus().setParagraph().run()}
                className={editorState.isParagraph ? activeStyle : inactiveStyle}
            >
                Paragraph
            </button>
            <button
                onClick={() => editor.chain().focus().toggleBold().run()}
                className={editorState.isBold ? activeStyle : inactiveStyle}
            >
                Bold
            </button>
            <button
                onClick={() => editor.chain().focus().toggleItalic().run()}
                className={editorState.isItalic ? activeStyle : inactiveStyle}
            >
                Italic
            </button>
            <button
                onClick={() => editor.chain().focus().toggleStrike().run()}
                className={editorState.isStrike ? activeStyle : inactiveStyle}
            >
                Strike
            </button>
            <button
                onClick={() => editor.chain().focus().toggleHighlight().run()}
                className={editorState.isHighlight ? activeStyle : inactiveStyle}
            >
                Highlight
            </button>
            <button
                onClick={() => editor.chain().focus().setTextAlign('left').run()}
                className={editorState.isAlignLeft ? activeStyle : inactiveStyle}
            >
                Left
            </button>
            <button
                onClick={() => editor.chain().focus().setTextAlign('center').run()}
                className={editorState.isAlignCenter ? activeStyle : inactiveStyle}
            >
                Center
            </button>
            <button
                onClick={() => editor.chain().focus().setTextAlign('right').run()}
                className={editorState.isAlignRight ? activeStyle : inactiveStyle}
            >
                Right
            </button>
            <button
                onClick={() => editor.chain().focus().setTextAlign('justify').run()}
                className={editorState.isAlignJustify ? activeStyle : inactiveStyle}
            >
                Justify
            </button>
        </div>
    )
}

export default function RTE({editor} : {editor: Editor}) {

    return (
        <div className="flex flex-col gap-2 w-7/10">
                <PostRTEMenu editor={editor} />
                <EditorContent editor={editor} className="border rounded-sm border-gray-400 bg-gray-50" />
        </div>
    )
}