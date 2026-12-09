export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface VerifyResidentRegisterImageInput {
	/** image_url */
	image_url?: string;
}
/** 주민등록등본 진위 확인(이미지·PDF) */
export function verifyResidentRegisterImage(input: VerifyResidentRegisterImageInput, options?: ApickOptions): Promise<ApickResponse>;

export interface VerifyForeignerIdImageInput {
	/** 뒷면 일련번호 (11자리). 2011-01-01 이후 발급분은 필수 */
	card_sn?: string;
	/** image_url */
	image_url?: string;
}
/** 외국인등록증 진위 확인(이미지·PDF) */
export function verifyForeignerIdImage(input: VerifyForeignerIdImageInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	verifyResidentRegisterImage(input: VerifyResidentRegisterImageInput, options?: ApickOptions): Promise<ApickResponse>;
	verifyForeignerIdImage(input: VerifyForeignerIdImageInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof verifyResidentRegisterImage;
export default main;
