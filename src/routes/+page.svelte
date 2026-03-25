<script lang="ts">
	import type { Todo } from '$lib/types';
	import TodoInput from '$lib/components/TodoInput.svelte';
	import TodoItem from '$lib/components/TodoItem.svelte';

	const MAX_TEXT_LENGTH = 100;
	let todos = $state<Todo[]>([]);
	let editingId = $state<number | null>(null);
	let isLoaded = $state(false);
	let currentFilter = $state<'all' | 'active' | 'completed'>('all');

	$effect(() => {
		const saved = localStorage.getItem('todos');
		if (saved) {
			try {
				const parsed = JSON.parse(saved);
				todos = parsed.map((t: Todo) => ({ ...t, createdAt: new Date(t.createdAt) }));
			} catch (e) {
				console.error(e);
			}
		}
		isLoaded = true;
	});

	$effect(() => {
		if (isLoaded) localStorage.setItem('todos', JSON.stringify(todos));
	});

	function addTodo(text: string) {
		todos = [
			...todos,
			{ id: Date.now(), text: text.trim(), completed: false, createdAt: new Date() }
		];
	}
	function toggleTodo(id: number) {
		todos = todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
	}
	function removeTodo(id: number) {
		todos = todos.filter((t) => t.id !== id);
	}
	function saveEdit(id: number, text: string) {
		todos = todos.map((t) => (t.id === id ? { ...t, text: text.trim() } : t));
		editingId = null;
	}
	function clearAll() {
		if (confirm('すべて削除しますか？')) todos = [];
	}

	let displayTodos = $derived(
		todos.filter((t) => {
			if (currentFilter === 'active') return !t.completed;
			if (currentFilter === 'completed') return t.completed;
			return true;
		})
	);
	let completedCount = $derived(todos.filter((t) => t.completed).length);
</script>

<div class="todo-app">
	<h2>TODOリスト</h2>
	<TodoInput onAdd={addTodo} onClearAll={clearAll} maxChars={MAX_TEXT_LENGTH} />

	<div class="filter-tabs">
		<button class:active={currentFilter === 'all'} onclick={() => (currentFilter = 'all')}
			>すべて</button
		>
		<button class:active={currentFilter === 'active'} onclick={() => (currentFilter = 'active')}
			>未完了</button
		>
		<button
			class:active={currentFilter === 'completed'}
			onclick={() => (currentFilter = 'completed')}>完了</button
		>
	</div>

	<div class="todo-list">
		{#each displayTodos as todo (todo.id)}
			<TodoItem
				{todo}
				bind:editingId
				onToggle={toggleTodo}
				onRemove={removeTodo}
				onSave={saveEdit}
				maxChars={MAX_TEXT_LENGTH}
			/>
		{:else}
			<p class="empty-msg">表示するタスクがありません</p>
		{/each}
	</div>

	{#if todos.length > 0}
		<footer class="todo-stats">
			<p>完了済み: <strong>{completedCount}</strong> / 全体: {todos.length}</p>
		</footer>
	{/if}
</div>

<style>
	.todo-app {
		max-width: 500px;
		margin: 2rem auto;
		padding: 1.5rem;
		background: white;
		border-radius: 8px;
		box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
	}
	h2 {
		color: #ff3e00;
		text-align: center;
	}
	.filter-tabs {
		display: flex;
		justify-content: center;
		gap: 0.5rem;
		margin: 1rem 0;
	}
	.filter-tabs button {
		background: #eee;
		border: none;
		padding: 0.4rem 0.8rem;
		border-radius: 4px;
		cursor: pointer;
	}
	.filter-tabs button.active {
		background: #ff3e00;
		color: white;
	}
	.todo-list {
		border-top: 1px solid #eee;
		margin-top: 1rem;
	}
	.empty-msg {
		text-align: center;
		color: #999;
		padding: 2rem;
	}
	.todo-stats {
		text-align: center;
		margin-top: 1.5rem;
		border-top: 1px solid #eee;
		color: #666;
	}
</style>
