sap.ui.define(['sap/fe/test/TemplatePage'], function(TemplatePage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new TemplatePage(
        'app.custom.zmastedetailv4fpm::ztest_cds_productMain',
        CustomPageDefinitions
    );
});