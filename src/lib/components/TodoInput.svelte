<script lang="ts">
	type Props = {
		onAdd: (text: string) => void;
		onClearAll: () => void;
		maxChars: number;
	};
	let { onAdd, onClearAll, maxChars }: Props = $props();
	let newTodo = $state<string>('');
	let error = $state<string | null>(null);

	function handleSubmit() {
		const trimmed = newTodo.trim();
		if (!trimmed) return;

		if (trimmed.length > maxChars) {
			error = `入力が長すぎます（最大 ${maxChars} 文字）`;
			return;
		}
		onAdd(trimmed);
		newTodo = '';
		error = null;
	}
</script>

<div class="add-todo-section">
	<div class="add-todo">
		<input
			type="text"
			bind:value={newTodo}
			placeholder="新しいTODOを入力"
			onkeydown={(e) => e.key === 'Enter' && handleSubmit()}
			class:input-error={error}
		/>
		<button class="add-button" onclick={handleSubmit}>追加</button>
		<!-- 	//空欄の場合は押せないようにする offにして薄くさせる -->
		<button class="clear-button" disabled={!newTodo.trim()} onclick={onClearAll}>すべて削除</button>
	</div>

	<div class="info-row">
		<span class="char-count" class:over={newTodo.length > maxChars}>
			{newTodo.length} / {maxChars}
		</span>
		{#if error}
			<p class="error-message">{error}</p>
		{/if}
	</div>
</div>

<style>
	.add-todo {
		display: flex;
		gap: 0.5rem;
		margin-bottom: 0.5rem;
	}
	input {
		flex: 1;
		padding: 0.5rem;
		border: 1px solid #ddd;
		border-radius: 4px;
	}
	.add-button {
		background-color: #4caf50;
		color: white;
		padding: 0.5rem 1rem;
		border: none;
		border-radius: 4px;
		cursor: pointer;
	}
	.clear-button {
		background-color: #f44336;
		color: white;
		padding: 0.5rem 1rem;
		border: none;
		border-radius: 4px;
		cursor: pointer;
	}
	.char-count {
		font-size: 0.7rem;
		color: #888;
	}
	.char-count.over {
		color: #ff4444;
		font-weight: bold;
	}
	.error-message {
		color: #ff4444;
		font-size: 0.8rem;
		margin: 0.2rem 0;
	}
	.input-error {
		border-color: #ff4444 !important;
	}
</style>
