'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	verifyResidentRegisterImage: { path: "/rest/identi_card_image/4", method: "POST" },
	verifyForeignerIdImage: { path: "/rest/identi_card_image/5", method: "POST" },
};

/** 주민등록등본 진위 확인(이미지·PDF) */
function verifyResidentRegisterImage(input, options) {
	return request(OPS.verifyResidentRegisterImage, input, options);
}

/** 외국인등록증 진위 확인(이미지·PDF) */
function verifyForeignerIdImage(input, options) {
	return request(OPS.verifyForeignerIdImage, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		verifyResidentRegisterImage: bind(verifyResidentRegisterImage),
		verifyForeignerIdImage: bind(verifyForeignerIdImage),
	};
}

module.exports = verifyResidentRegisterImage;
module.exports.default = verifyResidentRegisterImage;
Object.assign(module.exports, { verifyResidentRegisterImage, verifyForeignerIdImage, createClient, ApickError });
