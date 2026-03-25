<script lang="ts">
	import type { Todo } from '$lib/types';

	type Props = {
		todo: Todo;
		editingId: number | null;
		onToggle: (id: number) => void;
		onRemove: (id: number) => void;
		onSave: (id: number, text: string) => void;
		maxChars: number;
	};
	let { todo, editingId = $bindable(), onToggle, onRemove, onSave, maxChars }: Props = $props();
	let editText = $state('');

	$effect(() => {
		if (editingId === todo.id) {
			editText = todo.text;
		}
	});
	function handleSave() {
		const trimmed = editText.trim();
		if (!trimmed) {
			onRemove(todo.id);
		} else if (trimmed.length > maxChars) {
			alert(`${maxChars}文字以内で入力してください`);
			return;
		} else {
			onSave(todo.id, trimmed);
		}
		editingId = null;
	}
	function handleKeyDown(event: KeyboardEvent) {
		if (event.key === 'Enter') {
			handleSave();
		}
	}
</script>

<div class="todo-item" class:completed={todo.completed}>
	<input type="checkbox" checked={todo.completed} onchange={() => onToggle(todo.id)} />
	{#if editingId === todo.id}
		<input bind:value={editText} class="inline-edit-input" onkeydown={handleKeyDown} />
	{:else}
		<span class="text">{todo.text}</span>
	{/if}

	<span class="date">{todo.createdAt.toLocaleDateString('ja-JP')}</span>

	<div class="actions">
		{#if editingId !== todo.id}
			<button class="edit" onclick={() => (editingId = todo.id)}>編集</button>
		{:else}
			<button class="save" onclick={handleSave}>保存</button>
		{/if}
		<button class="delete" onclick={() => onRemove(todo.id)}>削除</button>
	</div>
</div>

<style>
	.todo-item {
		display: flex;
		align-items: center;
		padding: 0.5rem;
		border-bottom: 1px solid #eee;
		gap: 0.5rem;
	}
	.completed .text {
		text-decoration: line-through;
		opacity: 0.6;
	}
	.text,
	.inline-edit-input {
		flex: 1;
		min-width: 0;
		text-align: left;
	}
	.date {
		margin-left: auto;
		font-size: 0.8rem;
		color: #666;
		white-space: nowrap;
	}
	.edit,
	.save,
	.delete {
		width: 40px;
		height: 40px;
		border: none;
		color: white;
		cursor: pointer;
		border-radius: 4px;
		flex-shrink: 0;
	}
	.edit,
	.save {
		background-color: cadetblue;
	}
	.delete {
		background-color: #ff5a00;
	}

	@media (max-width: 768px) {
		.edit,
		.save,
		.delete {
			width: 44px;
			height: 44px;
		}
	}
</style>
