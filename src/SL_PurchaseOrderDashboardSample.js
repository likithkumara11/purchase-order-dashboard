/**
 * @NApiVersion 2.1
 * @NScriptType Suitelet
 */
define(['N/ui/serverWidget', 'N/query', 'N/log'], (serverWidget, query, log) => {

	const ST_PO_SQL = `
		SELECT t.tranid AS po_number,
			BUILTIN.DF(t.entity) AS vendor_name,
			BUILTIN.DF(tl.item) AS item_name,
			TO_CHAR(tl.expectedreceiptdate, 'MM/DD/YYYY') AS arrival_date,
			tl.quantity AS qty_ordered,
			NVL(tl.quantityshiprecv, 0) AS qty_received
		FROM transaction t
		JOIN transactionline tl ON tl.transaction = t.id
		WHERE t.type = 'PurchOrd'
			AND tl.mainline = 'F'
			AND tl.itemtype = 'InvtPart'
			AND tl.expectedreceiptdate BETWEEN TO_DATE(?, 'MM/DD/YYYY') AND TO_DATE(?, 'MM/DD/YYYY')
		ORDER BY tl.expectedreceiptdate, t.tranid`;

	const getOpenLines = (stFromDate, stToDate) => {
		return query.runSuiteQL({ query: ST_PO_SQL, params: [stFromDate, stToDate] })
			.asMappedResults()
			.filter((objRow) => Number(objRow.qty_ordered) > Number(objRow.qty_received));
	};

	const addFilters = (objForm, stFromDate, stToDate) => {
		const objFrom = objForm.addField({ id: 'custpage_from', type: serverWidget.FieldType.DATE, label: 'Arrival From' });
		const objTo = objForm.addField({ id: 'custpage_to', type: serverWidget.FieldType.DATE, label: 'Arrival To' });
		objFrom.defaultValue = stFromDate;
		objTo.defaultValue = stToDate;
		objForm.addSubmitButton({ label: 'Refresh' });
	};

	const addSummary = (objForm, arrLines) => {
		const flOpenQty = arrLines.reduce((flTotal, objRow) => flTotal + Number(objRow.qty_ordered) - Number(objRow.qty_received), 0);
		const objSummary = objForm.addField({ id: 'custpage_open_qty', type: serverWidget.FieldType.FLOAT, label: 'Open Quantity' });
		objSummary.defaultValue = flOpenQty;
		objSummary.updateDisplayType({ displayType: serverWidget.FieldDisplayType.INLINE });
	};

	const addLines = (objForm, arrLines) => {
		const objSublist = objForm.addSublist({ id: 'custpage_po_lines', type: serverWidget.SublistType.LIST, label: 'Open PO Lines' });
		objSublist.addField({ id: 'custpage_po', type: serverWidget.FieldType.TEXT, label: 'PO #' });
		objSublist.addField({ id: 'custpage_vendor', type: serverWidget.FieldType.TEXT, label: 'Vendor' });
		objSublist.addField({ id: 'custpage_item', type: serverWidget.FieldType.TEXT, label: 'Item' });
		objSublist.addField({ id: 'custpage_arrival', type: serverWidget.FieldType.TEXT, label: 'Arrival Date' });
		objSublist.addField({ id: 'custpage_ordered', type: serverWidget.FieldType.FLOAT, label: 'Ordered' });
		objSublist.addField({ id: 'custpage_received', type: serverWidget.FieldType.FLOAT, label: 'Received' });
		arrLines.forEach((objRow, intIndex) => {
			objSublist.setSublistValue({ id: 'custpage_po', line: intIndex, value: objRow.po_number || '-' });
			objSublist.setSublistValue({ id: 'custpage_vendor', line: intIndex, value: objRow.vendor_name || '-' });
			objSublist.setSublistValue({ id: 'custpage_item', line: intIndex, value: objRow.item_name || '-' });
			objSublist.setSublistValue({ id: 'custpage_arrival', line: intIndex, value: objRow.arrival_date || '-' });
			objSublist.setSublistValue({ id: 'custpage_ordered', line: intIndex, value: String(objRow.qty_ordered) });
			objSublist.setSublistValue({ id: 'custpage_received', line: intIndex, value: String(objRow.qty_received) });
		});
	};

	const onRequest = (context) => {
		try {
			const stFromDate = context.request.parameters.custpage_from || '01/01/2026';
			const stToDate = context.request.parameters.custpage_to || '12/31/2026';
			const arrLines = getOpenLines(stFromDate, stToDate);
			const objForm = serverWidget.createForm({ title: 'Purchase Order Dashboard (Sample)' });
			addFilters(objForm, stFromDate, stToDate);
			addSummary(objForm, arrLines);
			addLines(objForm, arrLines);
			log.audit({ title: 'PO dashboard sample', details: `Open lines ${arrLines.length} from ${stFromDate} to ${stToDate}` });
			context.response.writePage(objForm);
		} catch (error) {
			log.error({ title: 'PO dashboard sample failed', details: error.message });
			context.response.write('Something went wrong while loading the purchase order dashboard sample.');
		}
	};

	return { onRequest };
});
