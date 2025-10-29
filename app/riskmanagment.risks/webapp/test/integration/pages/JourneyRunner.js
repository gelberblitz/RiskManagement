sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"riskmanagment/risks/test/integration/pages/RisksList",
	"riskmanagment/risks/test/integration/pages/RisksObjectPage"
], function (JourneyRunner, RisksList, RisksObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('riskmanagment/risks') + '/test/flpSandbox.html#riskmanagmentrisks-tile',
        pages: {
			onTheRisksList: RisksList,
			onTheRisksObjectPage: RisksObjectPage
        },
        async: true
    });

    return runner;
});

