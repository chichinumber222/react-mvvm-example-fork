import React, { useState } from 'react';
import { observer } from 'mobx-react';
import TodoItemViewModel from '../viewmodels/TodoItemViewModel';

type TodoItemProps = {
    viewModel: TodoItemViewModel,
}

export default observer(
    ({viewModel} : TodoItemProps) => {
        
        const [isEditing, setIsEditing] = useState(false);
        const [draftContent, setDraftContent] = useState('');

        function onCheckboxChanged(e: React.FormEvent<HTMLInputElement>) {
            viewModel.setIsDone(e.currentTarget.checked);
        }

        function onInputChanged(e: React.FormEvent<HTMLInputElement>) {
            setDraftContent(e.currentTarget.value);
        }

        function onInputKeyUp(e: React.KeyboardEvent<HTMLInputElement>) {
            if (e.key === 'Enter') {
                update();   
            }
        }

        function update() {
            viewModel.updateContent(draftContent);
            setIsEditing(false);
        }

        function deleteItem() {
            viewModel.deleteTodoItem();
        }

        function startDrafting() {
            setDraftContent(viewModel.content);
            setIsEditing(true);
        }

        return (
            <li>
                {viewModel.isAwaiting
                    ? null
                    : <input type="checkbox" checked={viewModel.isDone} onChange={onCheckboxChanged}/>}
                {viewModel.isAwaiting
                    ? <span>Loading...</span>
                    : isEditing
                        ? <input onChange={onInputChanged} onKeyUp={onInputKeyUp} value={draftContent}/>
                        : <span onClick={startDrafting}>{viewModel.content}</span>}
                {isEditing
                    ? <button onClick={update}>Done</button>
                    : <button onClick={deleteItem}>Delete</button>}
                {viewModel.didRequestFail
                        ? <span>{viewModel.failReason}</span> 
                        : null}
            </li>
        );
    }
);