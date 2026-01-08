// toolbar.js

import { DraggableNode } from './draggableNode';
import './toolbar.css';

export const PipelineToolbar = () => {

    return (
        <div className="toolbar-container">
            <h2 className="toolbar-title">Node Palette</h2>
            <div className="toolbar-nodes">
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                <DraggableNode type='condition' label='Condition' />
                <DraggableNode type='math' label='Math' />
                <DraggableNode type='merge' label='Merge' />
                <DraggableNode type='filter' label='Filter' />
                <DraggableNode type='transform' label='Transform' />
            </div>
        </div>
    );
};
