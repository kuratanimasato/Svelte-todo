// src/app.d.ts
declare global {
	namespace App {
		// エラー型
		interface Error {
			message: string;
			code?: string;
		}

		// ローカル変数（サーバーサイドで使用）
		interface Locals {
			user?: {
				id: string;
				name: string;
				role: 'admin' | 'user';
			};
		}

		// ページデータ
		interface PageData {
			flash?: {
				type: 'success' | 'error';
				message: string;
			};
		}

		// ページ状態
		interface PageState {
			selected?: string;
		}
		// プラットフォーム固有の設定
		// interface Platform {}
	}
}

export {};
