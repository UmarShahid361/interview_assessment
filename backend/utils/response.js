export const sendSuccess = (res, message, data = null, status = 200) => {
	return res.status(status).json({
		success: true,
		message,
		data,
	});
};

export const sendError = (res, message, status = 400, errors = null) => {
	const response = {
		success: false,
		message,
	};

	if (errors) response.errors = errors;

	return res.status(status).json(response);
};
