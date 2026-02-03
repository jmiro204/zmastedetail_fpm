import Controller from "sap/fe/core/PageController";
import UIDataListBinding from "sap/ui/model/odata/v4/ODataListBinding";
import UIRouting from "sap/fe/core/controllerextensions/Routing";
import * as Device from "sap/ui/Device";
import UIEvents from "sap/ui/base/Event";
import { PropertyBindingInfo }  from "sap/ui/base/ManagedObject";
/**
 * @namespace app.custom.zmastedetailv4fpm.ext.main
 */
 interface collectionBindingInfo { 
         collectionBindingInfo: PropertyBindingInfo 
};
export default class Main extends Controller {

    private gRouting!: UIRouting;
   
    /**
     * Called when a controller is instantiated and its View controls (if available) are already created.
     * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
     * @memberOf app.custom.zmastedetailv4fpm.ext.main.Main
     */
    public onInit(): void {
        super.onInit(); // needs to be called to properly initialize the page controller
        this.gRouting = this.getExtensionAPI().getRouting() as UIRouting;
    }


    /**
     * Similar to onAfterRendering, but this hook is invoked before the controller's View is re-rendered
     * (NOT before the first rendering! onInit() is used for that one!).
     * @memberOf app.custom.zmastedetailv4fpm.ext.main.Main
     */
    //public onBeforeRendering(event: UI5Event): void {
    //   
    //}
    /**
     * Called when the Controller is destroyed. Use this one to free resources and finalize activities.
     * @memberOf app.custom.zmastedetailv4fpm.ext.main.Main
     */
    // public onExit(): void {
    //
    //  }

    public onBeforeRebindTable(event: UIEvents): void {
        const oBindingInfo = event.getParameter("collectionBindingInfo") as collectionBindingInfo;
        const oBindingParams = oBindingInfo.collectionBindingInfo;
        oBindingParams.events = {
            "dataReceived": (event: UIEvents) => {
                var oBinding = event.getSource() as UIDataListBinding,
                    oContext = oBinding.getAllCurrentContexts();
                if (oContext && oContext.length > 0 && !Device.system?.phone) {
                    let vContext = oContext[0];
                    void this.gRouting.navigateToRoute("ztest_cds_productObjectPagePage", {
                        ztest_cds_productKey: "'" + vContext.getProperty("Product") + "'",
                        query: {
                            "layout": "TwoColumnsMidExpanded"
                        }
                    });
                }
            }
        };
    }
}
