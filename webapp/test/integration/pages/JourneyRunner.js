sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"app/custom/zmastedetailv4fpm/test/integration/pages/ztest_cds_productMain"
], function (JourneyRunner, ztest_cds_productMain) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('app/custom/zmastedetailv4fpm') + '/test/flp.html#app-preview',
        pages: {
			onTheztest_cds_productMain: ztest_cds_productMain
        },
        async: true
    });

    return runner;
});

