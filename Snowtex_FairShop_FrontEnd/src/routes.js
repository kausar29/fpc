import React from "react";

const Dashboard = React.lazy(() => import("../src/views/dashboard/Dashboard"));
const CreateUser = React.lazy(() =>
  import("../src/views/Security/users/CreateUser")
);
const EditUser = React.lazy(() =>
  import("../src/views/Security/users/EditUser")
);
const UserList = React.lazy(() =>
  import("../src/views/Security/users/UserList")
);
const UserMenuPermissionList = React.lazy(() =>
  import("../src/views/Security/usermenupermission/UserMenuPermissionList")
);
const CreateMenu = React.lazy(() =>
  import("../src/views/Security/menus/CreateMenu")
);
const EditMenu = React.lazy(() =>
  import("../src/views/Security/menus/EditMenu")
);
const MenuList = React.lazy(() =>
  import("../src/views/Security/menus/MenuList")
);
const CreateRole = React.lazy(() =>
  import("../src/views/Security/roles/CreateRole")
);
const EditRole = React.lazy(() =>
  import("../src/views/Security/roles/EditRole")
);
const RoleList = React.lazy(() =>
  import("../src/views/Security/roles/RoleList")
);
const EmployeeList = React.lazy(() =>
  import("../src/views/Security/Employee/EmployeeList")
);
const EmployeeDeduction = React.lazy(() =>
  import("../src/views/Security/Employee/EmployeeDeduction")
);
const CreateDepartment = React.lazy(() =>
  import("../src/views/Setup/Department/CreateDepartment")
);
const EditDepartment = React.lazy(() =>
  import("../src/views/Setup/Department/EditDepartment")
);
const DepartmentList = React.lazy(() =>
  import("../src/views/Setup/Department/DepartmentList")
);

const CreateCompany = React.lazy(() =>
  import("../src/views/Setup/Company/CreateCompany")
);
const EditCompany = React.lazy(() =>
  import("../src/views/Setup/Company/EditCompany")
);
const CompanyList = React.lazy(() =>
  import("../src/views/Setup/Company/CompanyList")
);

const CreateUnit = React.lazy(() =>
  import("../src/views/Setup/Unit/CreateUnit")
);
const EditUnit = React.lazy(() => import("../src/views/Setup/Unit/EditUnit"));
const UnitList = React.lazy(() => import("../src/views/Setup/Unit/UnitList"));

const CreateFloor = React.lazy(() =>
  import("../src/views/Setup/Floor/CreateFloor")
);
const EditFloor = React.lazy(() =>
  import("../src/views/Setup/Floor/EditFloor")
);
const FloorList = React.lazy(() =>
  import("../src/views/Setup/Floor/FloorList")
);

const CreateLine = React.lazy(() =>
  import("../src/views/Setup/Line/CreateLine")
);
const EditLine = React.lazy(() => import("../src/views/Setup/Line/EditLine"));
const LineList = React.lazy(() => import("../src/views/Setup/Line/LineList"));

const HubConnection = React.lazy(() => 
  import("../src/views/FairShop/Hubs/SignalRNotification") 
);

const ItemGroupList = React.lazy(() => 
  import("../src/views/FairShop/Setup/ItemGroup/ItemGroupList")  
);

/*
const CreateSize = React.lazy(() =>
  import("../src/views/Setup/Size/CreateSize")
);
const EditSize = React.lazy(() => import("../src/views/Setup/Size/EditSize"));
const SizeList = React.lazy(() => import("../src/views/Setup/Size/SizeList"));

const CreateCalender = React.lazy(() =>
  import("../src/views/Setup/Calender/CreateCalender")
);

const CreateBuyer = React.lazy(() =>
  import("../src/views/ProductionSetup/Buyer/CreateBuyer")
);
const EditBuyer = React.lazy(() =>
  import("../src/views/ProductionSetup/Buyer/EditBuyer")
);
const BuyerList = React.lazy(() =>
  import("../src/views/ProductionSetup/Buyer/BuyerList")
);

const CreateprocessBulletin = React.lazy(() =>
  import("../src/views/IE/Processbulletin/CreateprocessBulletin")
);

const BulletinUploadVideo = React.lazy(() =>
  import("../src/views/IE/BulletInVideo/BulletinUploadVideo")
);
const BulletinUploadVideoView = React.lazy(() =>
  import("../src/views/IE/BulletInVideo/BulletinUploadVideoView")
);
const EditProcessBulletin = React.lazy(() =>
  import("../src/views/IE/Processbulletin/EditProcessBulletin")
);
const ProcessBulletinList = React.lazy(() =>
  import("../src/views/IE/Processbulletin/ProcessBulletinList")
);

const CreateStyleManagement = React.lazy(() =>
  import("../src/views/IE/StyleManagement/CreateStyleManagement")
);
const EditStyleManagement = React.lazy(() =>
  import("../src/views/IE/StyleManagement/EditStyleManagement")
);
const StyleManagementList = React.lazy(() =>
  import("../src/views/IE/StyleManagement/StyleManagementList")
);

const CreateProductionOrder = React.lazy(() =>
  import("../src/views/Production/ProductionOrder/CreateProductionOrder")
);
const ProductionOrderUpload = React.lazy(() =>
  import("../src/views/Production/ProductionOrder/ProductionOrderUpload")
);
const ProductionOrderCheck = React.lazy(() =>
  import("../src/views/Production/ProductionOrder/ProductionOrderCheck")
);
const EditProductionOrder = React.lazy(() =>
  import("../src/views/Production/ProductionOrder/EditProductionOrder")
);
const CreateMasterPO = React.lazy(() =>
  import("../src/views/Production/POManagement/CreateMasterPO")
);
const ProductionOrderList = React.lazy(() =>
  import("../src/views/Production/ProductionOrder/ProductionOrderList")
);
const HeadOfficeList = React.lazy(() =>
  import("../src/views/Production/POHeadOffice/HeadOfficeList")
);
const CreateProductionMachine = React.lazy(() =>
  import("../src/views/Setup/ProductionMachine/CreateProductionMachine")
);
const EditProductionMachine = React.lazy(() =>
  import("../src/views/Setup/ProductionMachine/EditProductionMachine")
);
const ProductionMachineList = React.lazy(() =>
  import("../src/views/Setup/ProductionMachine/ProductionMachineList")
);

const CreateBsOperation = React.lazy(() =>
  import("../src/views/Setup/BsOperation/CreateBsOperation")
);
const EditBsOperation = React.lazy(() =>
  import("../src/views/Setup/BsOperation/EditBsOperation")
);
const BsOperationList = React.lazy(() =>
  import("../src/views/Setup/BsOperation/BsOperationList")
);

const CreateItem = React.lazy(() =>
  import("../src/views/Setup/Item/CreateItem")
);
const EditItem = React.lazy(() => import("../src/views/Setup/Item/EditItem"));
const ItemList = React.lazy(() => import("../src/views/Setup/Item/ItemList"));

const CreateSection = React.lazy(() =>
  import("../src/views/Setup/Section/CreateSection")
);
const EditSection = React.lazy(() =>
  import("../src/views/Setup/Section/EditSection")
);
const SectionList = React.lazy(() =>
  import("../src/views/Setup/Section/SectionList")
);
const CreateSubSection = React.lazy(() =>
  import("../src/views/Setup/SubSection/CreateSubSection")
);
const EditSubSection = React.lazy(() =>
  import("../src/views/Setup/SubSection/EditSubSection")
);
const SubSectionList = React.lazy(() =>
  import("../src/views/Setup/SubSection/SubSectionList")
);
const CreateTemplate = React.lazy(() =>
  import("../src/views/Setup/Template/CreateTemplate")
);

const CreateColor = React.lazy(() =>
  import("../src/views/Setup/Color/CreateColor")
);
const EditColor = React.lazy(() =>
  import("../src/views/Setup/Color/EditColor")
);
const ColorList = React.lazy(() =>
  import("../src/views/Setup/Color/ColorList")
);
const CreateSeason = React.lazy(() =>
  import("../src/views/Setup/Season/CreateSeason")
);
const EditSeason = React.lazy(() =>
  import("../src/views/Setup/Season/EditSeason")
);
const SeasonList = React.lazy(() =>
  import("../src/views/Setup/Season/SeasonList")
);
const CreateOrderType = React.lazy(() =>
  import("../src/views/Setup/OrderType/CreateOrderType")
);
const EditOrderType = React.lazy(() =>
  import("../src/views/Setup/OrderType/EditOrderType")
);
const OrderTypeList = React.lazy(() =>
  import("../src/views/Setup/OrderType/OrderTypeList")
);
const CreateCurrency = React.lazy(() =>
  import("../src/views/Setup/Currency/CreateCurrency")
);
const EditCurrency = React.lazy(() =>
  import("../src/views/Setup/Currency/EditCurrency")
);
const CurrencyList = React.lazy(() =>
  import("../src/views/Setup/Currency/CurrencyList")
);
const CreatePaymentMethod = React.lazy(() =>
  import("../src/views/Setup/PaymentMethod/CreatePaymentMethod")
);
const EditPaymentMethod = React.lazy(() =>
  import("../src/views/Setup/PaymentMethod/EditPaymentMethod")
);
const PaymentMethodList = React.lazy(() =>
  import("../src/views/Setup/PaymentMethod/PaymentMethodList")
);
const CreateDestinationPort = React.lazy(() =>
  import("../src/views/Setup/DestinationPort/CreateDestinationPort")
);
const EditDestinationPort = React.lazy(() =>
  import("../src/views/Setup/DestinationPort/EditDestinationPort")
);
const DestinationPortList = React.lazy(() =>
  import("../src/views/Setup/DestinationPort/DestinationPortList")
);
const CreateStore = React.lazy(() =>
  import("../src/views/Setup/Store/CreateStore")
);
const EditStore = React.lazy(() =>
  import("../src/views/Setup/Store/EditStore")
);
const StoreList = React.lazy(() =>
  import("../src/views/Setup/Store/StoreList")
);
const CreateShipmentMode = React.lazy(() =>
  import("../src/views/Setup/ShipmentMode/CreateShipmentMode")
);
const EditShipmentMode = React.lazy(() =>
  import("../src/views/Setup/ShipmentMode/EditShipmentMode")
);
const ShipmentModeList = React.lazy(() =>
  import("../src/views/Setup/ShipmentMode/ShipmentModeList")
);
const CreateDeliveryPort = React.lazy(() =>
  import("../src/views/Setup/DeliveryPort/CreateDeliveryPort")
);
const EditDeliveryPort = React.lazy(() =>
  import("../src/views/Setup/DeliveryPort/EditDeliveryPort")
);
const DeliveryPortList = React.lazy(() =>
  import("../src/views/Setup/DeliveryPort/DeliveryPortList")
);
const CreateLoadingPort = React.lazy(() =>
  import("../src/views/Setup/LoadingPort/CreateLoadingPort")
);
const EditLoadingPort = React.lazy(() =>
  import("../src/views/Setup/LoadingPort/EditLoadingPort")
);
const LoadingPortList = React.lazy(() =>
  import("../src/views/Setup/LoadingPort/LoadingPortList")
);

const ProcessBulletinApprovalList = React.lazy(() =>
  import("../src/views/IE/ProcessbulletinApproval/ProcessBulletinApprovalList")
);

const ProcessBulletinApprovalView = React.lazy(() =>
  import("../src/views/IE/ProcessbulletinApproval/ProcessBulletinApprovalView")
);

const BuyerReports = React.lazy(() => import("../src/reports/buyer/buyer"));

const CreateOperatorProcessTag = React.lazy(() =>
  import("../src/views/IE/Operator&ProcessTag/CreateOperatorProcessTag")
);

const OperatorProcessTagList = React.lazy(() =>
  import("../src/views/IE/Operator&ProcessTag/OperatorProcessTagList")
);

const CreatePaperLayout = React.lazy(() =>
  import("../src/views/IE/PaperLayout/CreatePaperLayout")
);

const CreateDeliveryPlace = React.lazy(() =>
  import("../src/views/Setup/DeliveryPlace/CreateDeliveryPlace")
);
const EditDeliveryPlace = React.lazy(() =>
  import("../src/views/Setup/DeliveryPlace/EditDeliveryPlace")
);
const DeliveryPlaceList = React.lazy(() =>
  import("../src/views/Setup/DeliveryPlace/DeliveryPlaceList")
);

const PaperLayoutPendingList = React.lazy(() =>
  import("../src/views/IE/PaperLayoutApproval/PaperLayoutPendingList")
);
const PaperLayoutApprovalView = React.lazy(() =>
  import("../src/views/IE/PaperLayoutApproval/PaperLayoutApprovalView")
);

const PaperLayoutList = React.lazy(() =>
  import("../src/views/IE/PaperLayout/PaperLayoutList")
);
const CreateDestinationCountry = React.lazy(() =>
  import("../src/views/Setup/DestinationCountry/CreateDestinationCountry")
);
const EditDestinationCountry = React.lazy(() =>
  import("../src/views/Setup/DestinationCountry/EditDestinationCountryList")
);
const DestinationcountryList = React.lazy(() =>
  import("../src/views/Setup/DestinationCountry/DestinationCountryList")
);

const CreateDestinationPlace = React.lazy(() =>
  import("../src/views/Setup/DestinationPlace/CreateDestinationPlace")
);
const EditDestinationPlace = React.lazy(() =>
  import("../src/views/Setup/DestinationPlace/EditDestinationPlaceList")
);
const DestinationPlaceList = React.lazy(() =>
  import("../src/views/Setup/DestinationPlace/DestinationPlaceList")
);

const CreateCaptypeGroup = React.lazy(() =>
  import("../src/views/Setup/CaptypeGroup/CreateCaptypeGroup")
);
const EditCaptypeGroup = React.lazy(() =>
  import("../src/views/Setup/CaptypeGroup/EditCaptypeGroupList")
);
const CaptypeGroupList = React.lazy(() =>
  import("../src/views/Setup/CaptypeGroup/CaptypeGroupList")
);

const CreateShippingStatus = React.lazy(() =>
  import("../src/views/Setup/ShippingStatus/CreateShippingStatus")
);
const EditShippingStatus = React.lazy(() =>
  import("../src/views/Setup/ShippingStatus/EditShippingStatusList")
);
const ShippingStatusList = React.lazy(() =>
  import("../src/views/Setup/ShippingStatus/ShippingStatusList")
);
const Error = React.lazy(() => import("./Login/Error"));

const CreateFloorWiseLine = React.lazy(() =>
  import("../src/views/Setup/FloorWiseLine/CreateFloorWiseLine")
);

const CreateUpdateListBuyerWiseCompany = React.lazy(() =>
  import("../src/views/Setup/BuyerWiseCompany/CreateUpdateListBuyerWiseCompany")
);

const StyleNotBulletinYetManagement = React.lazy(() =>
  import("./views/IE/StyleNotBulletinYet/StyleNotBulletinYetManagement")
);

const LinePaperLayoutPandingList = React.lazy(() =>
  import("./views/IE/LinePaperLayoutApproval/LinePaperLayoutPandingList")
);

const LinePaperLayoutView = React.lazy(() =>
  import("./views/IE/LinePaperLayoutApproval/LinePaperLayoutView")
);
const WeeklyProjectionEntry = React.lazy(() =>
  import("./views/ProductionPlanning/WeeklyProjection/WeeklyProjectionEntry")
);
const MonthlyProjectionEntry = React.lazy(() =>
  import("./views/ProductionPlanning/MonthlyProjection/MonthlyProjectionEntry")
);
const MonthlyProjectionViewEntry = React.lazy(() =>
  import(
    "./views/ProductionPlanning/MonthlyProjectionView/MonthlyProjectionViewEntry"
  )
);
const ProductionPlanningInitial = React.lazy(() =>
  import(
    "./views/ProductionPlanning/ProductionPlanningInitial/ProductionPlaningInitialCreateUpdate"
  )
);
const PricePerMinute = React.lazy(() =>
  import("./views/ProductionPlanning/PricePerMinute/PricePerMinute")
);
const BWiseFOBCMEntry = React.lazy(() =>
  import("./views/ProductionPlanning/BWiseFOBCMEntry/BWiseFOBCMEntry")
);

const BWiseFOBCMEntryList = React.lazy(() =>
  import("./views/ProductionPlanning/BWiseFOBCMEntry/BWiseFOBCMEntryList")
);

const BWiseFOBCMEntryUpdate = React.lazy(() =>
  import("./views/ProductionPlanning/BWiseFOBCMEntry/BWiseFOBCMEntryUpdate")
);
const CompanyWiseLineCapacity = React.lazy(() =>
  import("./views/ProductionPlanning/CompanyWiseLineCapacity")
);

const CuttingFebricsRequisitionList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingFebricsRequisition/CuttingFebricsRequisitionList"
  )
);
const CuttingFebricsRequisitionCreate = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingFebricsRequisition/CuttingFebricsRequisitionCreate"
  )
);
const CuttingFebricsRequisitionUpdate = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingFebricsRequisition/CuttingFebricsRequisitionEdit"
  )
);
const CuttingFebricsRequisitionApprovalList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingFebricsRequisition/CuttingFebricsRequistionApprovalList"
  )
);

const CuttingFebricsIssueList = React.lazy(() =>
  import("./views/FabricsStore/CuttingFebricsIssue/CuttingFebricsIssueList")
);
const CuttingFebricsIssueCreate = React.lazy(() =>
  import("./views/FabricsStore/CuttingFebricsIssue/CuttingFebricsIssueCreate")
);
const CuttingFebricsIssueUpdate = React.lazy(() =>
  import("./views/FabricsStore/CuttingFebricsIssue/CuttingFebricsIssueEdit")
);
const CuttingFebricsIssueRecieveList = React.lazy(() =>
  import("./views/FabricsStore/CuttingFebricsIssue/CuttingFebricsIssueRecieve")
);

const VideoNotUpdatedYet = React.lazy(() =>
  import("../src/reports/IE/VideoNotUpdatedYet")
);
const ProcessVideoSummary = React.lazy(() =>
  import("../src/reports/IE/ProcessVideoSummary")
);
const PaperlayoutReport = React.lazy(() =>
  import("../src/reports/IE/PaperlayoutReport")
);
const PaperlayoutReportVisual = React.lazy(() =>
  import("../src/reports/IE/PaperlayoutReportVisual")
);
const WeeklyShipmentScheduleReport = React.lazy(() =>
  import("./reports/Production/WeeklyShipmentSchedule")
);
const PrintingSummary = React.lazy(() =>
  import("./reports/Production/PrintingSummary")
);
const WeeklyProjectionSummary = React.lazy(() =>
  import("./reports/Production/WeeklyProjectionSummary")
);
const FactoryWiseProjectionSummary = React.lazy(() =>
  import("./reports/Production/FactoryWiseProjectionSummary")
);
const BuyerSeasonWiseTotalOrder = React.lazy(() =>
  import("../src/reports/Production/BuyerSeasonWiseTotalOrder")
);
const BuyerWiseStyleSMV = React.lazy(() =>
  import("../src/reports/IE/BuyerWiseStyleSMV")
);
const BuyerWiseOrderStatus = React.lazy(() =>
  import("../src/reports/Production/BuyerWiseOrderStatus")
);
const ProductionOrderTrackHO = React.lazy(() =>
  import("../src/reports/Production/ProductionOrderTrackHO")
);
const BuyerWiseProductionSummary = React.lazy(() =>
  import("../src/reports/Production/BuyerWiseProductionSummary")
);
const BuyerSeasonWiseOrderSummary = React.lazy(() =>
  import("../src/reports/Production/BuyerSeasonWiseOrderSummary")
);
const LinePaperLayoutReport = React.lazy(() =>
  import("../src/reports/IE/LinePaperLayout")
);
const LineMachineFlowChart = React.lazy(() =>
  import("../src/reports/IE/LineMachineFlowChart")
);
const FloorWiseMachineFind = React.lazy(() =>
  import("../src/reports/IE/FloorWiseMachineFind")
);
const StyleWiseSeasonFind = React.lazy(() =>
  import("../src/reports/IE/StyleWiseSeasonFind")
);
const RunningStyleFound = React.lazy(() =>
  import("../src/reports/IE/RunningStyleFound")
);

const LaywiseCuttingList = React.lazy(() =>
  import("./views/CuttingRoomManagement/LaywiseCutting/LaywiseCuttingList")
);
const LaywiseCuttingCreate = React.lazy(() =>
  import("./views/CuttingRoomManagement/LaywiseCutting/LaywiseCuttingCreate")
);
const LaywiseCuttingEdit = React.lazy(() =>
  import("./views/CuttingRoomManagement/LaywiseCutting/LaywiseCuttingEdit")
);

const MarkerRatioRequisitionList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/MarkerRatioRequisition/MarkerRatioRequisitionList"
  )
);
const MarkerRatioRequisitionCreate = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/MarkerRatioRequisition/MarkerRatioRequisitionCreate"
  )
);
const MarkerRatioRequisitionEdit = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/MarkerRatioRequisition/MarkerRatioRequisitionEdit"
  )
);

const MarkerRatioRequisitionNewCut = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/MarkerRatioRequisition/MarkerRatioRequisitionNewCut"
  )
);

const PlanningUnitList = React.lazy(() =>
  import("./views/PlanningBoard/PlanningUnit/PlanningUnitList")
);
const PlanningUnitCreate = React.lazy(() =>
  import("./views/PlanningBoard/PlanningUnit/PlanningUnitCreate")
);
const PlanningUnitEdit = React.lazy(() =>
  import("./views/PlanningBoard/PlanningUnit/PlanningUnitEdit")
);

const PlanningDashboard = React.lazy(() =>
  import("./views/PlanningBoard/PlanningDashboard/PlanningDashboard")
);

const CreatePlanJob = React.lazy(() =>
  import("./views/PlanningBoard/PlanJob/CreatePlanJob")
);
const EditPlanJob = React.lazy(() =>
  import("./views/PlanningBoard/PlanJob/EditPlanJob")
);
const PlanJobList = React.lazy(() =>
  import("./views/PlanningBoard/PlanJob/PlanJobList")
);

const CreateStyleWisePrice = React.lazy(() =>
  import("./views/Finishing/StyleWisePrice/CreateStyleWisePrice")
);
const EditStyleWisePrice = React.lazy(() =>
  import("./views/Finishing/StyleWisePrice/EditStyleWisePrice")
);
const StyleWisePriceList = React.lazy(() =>
  import("./views/Finishing/StyleWisePrice/StyleWisePriceList")
);
const WarehouseLineCapacityCreate = React.lazy(() =>
  import(
    "../src/views/Finishing/Setup/WarehouseLineCapacity/WarehouseLineCapacityCreate"
  )
);

const WarehouseLineCapacityReport = React.lazy(() =>
  import("../src/reports/Finishing/WarehouseLineCapacityReport")
);

const WarehouseOpeningStockCreate = React.lazy(() =>
  import("./views/Finishing/WarehouseOpeningStock/WarehouseOpeningStockCreate")
);
const EditWarehouseOpeningStock = React.lazy(() =>
  import("./views/Finishing/WarehouseOpeningStock/EditWarehouseOpeningStock")
);
const WarehouseOpeningStockList = React.lazy(() =>
  import("./views/Finishing/WarehouseOpeningStock/WarehouseOpeningStockList")
);

const LearningCurveCreate = React.lazy(() =>
  import("./views/PlanningBoard/LearningCurve/LearningCurveCreate")
);
const LearningCurveEdit = React.lazy(() =>
  import("./views/PlanningBoard/LearningCurve/LearningCurveEdit")
);
const LearningCurveList = React.lazy(() =>
  import("./views/PlanningBoard/LearningCurve/LearningCurveList")
);

const CreateSewingLineEntry = React.lazy(() =>
  import("./views/PPC/SwingLineEntry/CreateSewingLineEntry")
);
const EditSewingLineEntry = React.lazy(() =>
  import("./views/PPC/SwingLineEntry/EditSewingLineEntry")
);
const SewingLineList = React.lazy(() =>
  import("./views/PPC/SwingLineEntry/SewingLineList")
);

const SewingLineEntry = React.lazy(() =>
  import("./views/PPC/SwingLineEdit/SewingLineEntry")
);
const SewingLineEdit = React.lazy(() =>
  import("./views/PPC/SwingLineEdit/SewingLineEdit")
);
const SewingLine = React.lazy(() =>
  import("./views/PPC/SwingLineEdit/SewingLine")
);

const CreateSwingpRroductionOutputEntry = React.lazy(() =>
  import(
    "./views/PPC/SwingpRroductionOutputEntry/CreateSwingpRroductionOutputEntry"
  )
);
const EditSwingpRroductionOutputEntry = React.lazy(() =>
  import(
    "./views/PPC/SwingpRroductionOutputEntry/EditSwingpRroductionOutputEntry"
  )
);
const SwingpRroductionOutputEntryList = React.lazy(() =>
  import(
    "./views/PPC/SwingpRroductionOutputEntry/SwingpRroductionOutputEntryList"
  )
);
const CreateClosingAndStockBalanceDeclaration = React.lazy(() =>
  import(
    "./views/PPC/ClosingAndStockBalanceDeclaration/CreateClosingAndStockBalanceDeclaration"
  )
);
const ClosingAndStockBalanceDeclarationList = React.lazy(() =>
  import(
    "./views/PPC/ClosingAndStockBalanceDeclaration/ClosingAndStockBalanceDeclarationList"
  )
);
const CreateLeftoverSecondGoodsDeclaration = React.lazy(() =>
  import(
    "./views/PPC/LeftoverSecondGoodsDeclaration/CreateLeftoverSecondGoodsDeclaration"
  )
);
const EditLeftoverSecondGoodsDeclaration = React.lazy(() =>
  import(
    "./views/PPC/LeftoverSecondGoodsDeclaration/EditLeftoverSecondGoodsDeclaration"
  )
);
const LeftoverSecondGoodsDeclarationList = React.lazy(() =>
  import(
    "./views/PPC/LeftoverSecondGoodsDeclaration/LeftoverSecondGoodsDeclarationList"
  )
);
const CreateLeftoverToGiftSampleDeclaration = React.lazy(() =>
  import(
    "./views/PPC/LeftoverToGiftSampleDeclaration/CreateLeftoverToGiftSampleDeclaration"
  )
);
const EditLeftoverToGiftSampleDeclaration = React.lazy(() =>
  import(
    "./views/PPC/LeftoverToGiftSampleDeclaration/EditLeftoverToGiftSampleDeclaration"
  )
);
const LeftoverToGiftSampleDeclarationList = React.lazy(() =>
  import(
    "./views/PPC/LeftoverToGiftSampleDeclaration/LeftoverToGiftSampleDeclarationList"
  )
);
const ReviseShipdate = React.lazy(() =>
  import("./views/PPC/ReviseShipdate/ReviseShipdate")
);
const ProductionDataUpload = React.lazy(() =>
  import("./views/IE/ProductionDataUpload/ProductionDataUpload")
);

const MatchStyleList = React.lazy(() =>
  import("./views/HeadOfficeDataManagement/MachStyle/MatchStyleList")
);

const CreateCuttingPlanningEntry = React.lazy(() =>
  import("./views/CuttingPlanning/CreateCuttingPlanningEntry")
);

const EditOperatorProcessTag = React.lazy(() =>
  import("../src/views/IE/Operator&ProcessTag/EditOperatorProcessTag")
);

const PlanningDashboardView = React.lazy(() =>
  import("./views/PlanningBoard/PlanningDashboardView/PlanningDashboardView")
);

const PlanningDashboardViewBuyerWise = React.lazy(() =>
  import(
    "./views/PlanningBoard/PlanningDashboardViewBuyerWise/PlanningDashboardViewBuyerWise"
  )
);

const CreateCutBundlePart = React.lazy(() =>
  import("../src/views/Setup/CutBundlePart/CreateCutBundlePart")
);
const EditCutBundlePart = React.lazy(() =>
  import("../src/views/Setup/CutBundlePart/EditCutBundlePart")
);
const CutBundlePartList = React.lazy(() =>
  import("../src/views/Setup/CutBundlePart/CutBundlePartList")
);
const PPCProductionOutputReport = React.lazy(() =>
  import("../src/reports/PPC/PPCProductionOutput")
);
const ClosingAndStockBalanceReport = React.lazy(() =>
  import("../src/reports/PPC/ClosingAndStockBalanceReport")
);

const DateWiseProductionOutputReport = React.lazy(() =>
  import("../src/reports/PPC/DateWiseProductionReport")
);
const FloorWiseWorkingHour = React.lazy(() =>
  import("./reports/Planning/FloorWiseWorkingHour")
);

const DailyProductionWipReport = React.lazy(() =>
  import("../src/reports/PPC/DailyProductionWipReport")
);
const DailySizewiseReceivedRegister = React.lazy(() =>
  import("../src/reports/PPC/DailySizewiseReceivedRegister")
);
const DailyLineWiseProductionStatus = React.lazy(() =>
  import("../src/reports/PPC/DailyLineWiseProductionStatus")
);

const PPCProductionReportTrack = React.lazy(() =>
  import("../src/reports/PPC/PPCProductionReportTrack")
);
const PPCPreviousShipdateFind = React.lazy(() =>
  import("../src/reports/PPC/PPCPreviousShipdateFind")
);
const PPCProductionDataCheck = React.lazy(() =>
  import("../src/reports/PPC/PPCProductionDataCheck")
);
const ShipmentScheduleReport = React.lazy(() =>
  import("../src/reports/PPC/ShipmentScheduleReport")
);
const SizewiseOrderTrackingSummary = React.lazy(() =>
  import("../src/reports/PPC/SizewiseOrderTrackingSummary")
);
// const DailyProductionStatus = React.lazy(() =>
//   import("../src/reports/PPC/DailyProductionStatus")
// );

// cutting report
const CuttingStock = React.lazy(() =>
  import("../src/reports/Cutting/CuttingStock")
);
const ConsignmentCheck = React.lazy(() =>
  import("../src/reports/Cutting/ConsignmentCheck")
);
const JobWiseCutNumberCheck = React.lazy(() =>
  import("../src/reports/Cutting/JobWiseCutNumberCheck")
);
const CuttingStockIssue = React.lazy(() =>
  import("../src/reports/Cutting/CuttingStockIssue")
);

const CuttingStockReport = React.lazy(() =>
  import("../src/reports/Cutting/CuttingStockReport")
);

const IssueReport = React.lazy(() =>
  import("../src/reports/Cutting/IssueReport")
);
const DailyIssueReport = React.lazy(() =>
  import("../src/reports/Cutting/DailyIssueReport")
);
const DailyIssueReportLineWise = React.lazy(() =>
  import("../src/reports/Cutting/DailyIssueReportLineWise")
);
const DailyIssueReportLineWiseM = React.lazy(() =>
  import("../src/reports/Cutting/DailyIssueReportLineWiseM")
);
const StyleWiseSummary = React.lazy(() =>
  import("../src/reports/Cutting/StyleWiseSummary")
);
const BuyerWiseSummary = React.lazy(() =>
  import("../src/reports/Cutting/BuyerWiseSummary")
);
const JobWiseSummary = React.lazy(() =>
  import("../src/reports/Cutting/JobWiseSummary")
);
const FloorWiseSummary = React.lazy(() =>
  import("../src/reports/Cutting/FloorWiseSummary")
);

const DailyCuttingReport = React.lazy(() =>
  import("../src/reports/Cutting/DailyCuttingReport")
);
const StockSummaryReport = React.lazy(() =>
  import("../src/reports/Cutting/StockSummaryReport")
);

const CuttingWIPReport = React.lazy(() =>
  import("../src/reports/Cutting/CuttingWIPReport")
);
const BundleStickerIssueList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/BundleStickerIssue/BundleStickerIssueList"
  )
);
const BundleStickerIssueCreate = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/BundleStickerIssue/BundleStickerIssueCreate"
  )
);
const BundleStickerIssueEdit = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/BundleStickerIssue/BundleStickerIssueEdit"
  )
);

const BundleStickerIssueGenList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/BundleStickerIssue/BundleStickerIssueGenList"
  )
);
const BundleStickerIssueAppView = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/BundleStickerIssue/BundleStickerIssueAppView"
  )
);

const LinewiseStyleAllocation = React.lazy(() =>
  import("./reports/Planning/LinewiseStyleAllocation")
);

const MonthlyAvgLine = React.lazy(() =>
  import("./reports/Planning/MonthlyAvgLine")
);
const JobWiseProduction = React.lazy(() =>
  import("./reports/Planning/JobWiseProduction")
);
const OrderVSPlan = React.lazy(() => import("./reports/Planning/OrderVSPlan"));
const StylewiseMachine = React.lazy(() =>
  import("./reports/Planning/StylewiseMachine")
);

const MarkerRatioRequisitionApproval = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/MarkerRatioRequisitionApproval/MarkerRatioRequisitionApproval"
  )
);

const MarkerRatioRequisitionAppView = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/MarkerRatioRequisitionApproval/MarkerRatioRequisitionAppView"
  )
);

const MarkerRatioList = React.lazy(() =>
  import("./views/CuttingRoomManagement/MarkerRatioEntry/MarkerRatioList")
);
const MarkerRatioCreate = React.lazy(() =>
  import("./views/CuttingRoomManagement/MarkerRatioEntry/MarkerRatioCreate")
);

const MarkerRatioPendingList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/MarkerRatioApproval/MarkerRatioPendingList"
  )
);
const MarkerRatioView = React.lazy(() =>
  import("./views/CuttingRoomManagement/MarkerRatioApproval/MarkerRatioView")
);

const CuttingStockEntryList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/CuttingStockEntry/CuttingStockEntryList"
  )
);
const CuttingStockEntry = React.lazy(() =>
  import("./views/CuttingRoomManagement/CuttingStockEntry/CuttingStockEntry")
);
const SewingStockTransferList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/SewingStockTransfer/SewingStockTransferList"
  )
);
const SewingIssueTransferList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/SewingIssueTransfer/SewingIssueTransferList"
  )
);

const PreviousCuttingStockEntry = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/PreviousCuttingStockEntry/PreviousCuttingStockEntry"
  )
);
const PreviousCuttingStockEntryEdit = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/PreviousCuttingStockEntry/PreviousCuttingStockEntryEdit"
  )
);
const PreviousCuttingStockEntryList = React.lazy(() =>
  import(
    "./views/CuttingRoomManagement/PreviousCuttingStockEntry/PreviousCuttingStockEntryList"
  )
);

const ProductionCuttingReport = React.lazy(() =>
  import("./reports/Cutting/ProductionCuttingReport")
);

// Planning report
const StylePlanningCheck = React.lazy(() =>
  import("../src/reports/Planning/StylePlanningCheck")
);
const ProdLineCalculation = React.lazy(() =>
  import("./views/PlanningBoard/LineCalculation/ProdLineCalculation")
);

// Finishing Route
const AssortDataList = React.lazy(() =>
  import("./views/Finishing/AssortData/AssortDataList")
);
const AssortDataCreate = React.lazy(() =>
  import("./views/Finishing/AssortData/AssortDataCreate")
);

const AssortDataEdit = React.lazy(() =>
  import("./views/Finishing/AssortData/AssortDataEdit")
);

const AssortNonRatioList = React.lazy(() =>
  import("./views/Finishing/AssortNonRatio/AssortNonRatioList")
);
const AssortNonRatioCreate = React.lazy(() =>
  import("./views/Finishing/AssortNonRatio/AssortNonRatioCreate")
);

const AssortNonRatioEdit = React.lazy(() =>
  import("./views/Finishing/AssortNonRatio/AssortNonRatioEdit")
);

const PackingList = React.lazy(() =>
  import("./views/Finishing/Packing/PackingList")
);

const PackingCreate = React.lazy(() =>
  import("./views/Finishing/Packing/PackingCreate")
);

const SendFinishedgoodsEdit = React.lazy(() =>
  import("./views/Finishing/SendFinishedGoods/SendFinishedgoodsEdit")
);

const SendFinishedgoodsList = React.lazy(() =>
  import("./views/Finishing/SendFinishedGoods/SendFinishedgoodsList")
);

const SendFinishedgoodsListPackWise = React.lazy(() =>
  import(
    "./views/Finishing/SendFinishedGoodsPackWise/SendFinishedgoodsListPackWise"
  )
);

const WHStockReceivedListPackWise = React.lazy(() =>
  import(
    "./views/Finishing/WarehouseStockReceivedPackWise/WHStockReceivedListPackWise"
  )
);

const SendFinishedgoodsCreate = React.lazy(() =>
  import("./views/Finishing/SendFinishedGoods/SendFinishedgoodsCreate")
);

const SendFinishedGoodsScanCreate = React.lazy(() =>
  import("./views/Finishing/SendFinishedGoodsScan/SendFinishedGoodsScanCreate")
);

const LineManagementCreate_M = React.lazy(() =>
  import(
    "./views/Finishing/WarehouseLineManagementManual/LineManagementCreate_M"
  )
);
const EditLineManagement_Manual = React.lazy(() =>
  import(
    "./views/Finishing/WarehouseLineManagementManual/EditLineManagement_Manual"
  )
);
const LineManagementManualList = React.lazy(() =>
  import(
    "./views/Finishing/WarehouseLineManagementManual/LineManagementManualList"
  )
);

const CartonBackProcessList = React.lazy(() =>
  import("./views/Finishing/CartonBackProcess/CartonBackProcessList")
);

const LineManagementCreate = React.lazy(() =>
  import("./views/Finishing/WarehouseLineManagement/LineManagementCreate")
);

const WarehouseLineTransfer = React.lazy(() =>
  import("./views/Finishing/WarehouseLineManagement/WarehouseLineTransfer")
);

const RollLocationManagement = React.lazy(() =>
  import("./views/Store/RollAndRackManagement/RollLocationManagement")
);

const WarehouseStockreceivedList = React.lazy(() =>
  import("./views/Finishing/WarehouseStockReceived/WarehouseStockreceivedList")
);

const WarehouseStockreceivedEdit = React.lazy(() =>
  import("./views/Finishing/WarehouseStockReceived/WarehouseStockreceivedEdit")
);

const WarehouseStockreceivedCreate = React.lazy(() =>
  import(
    "./views/Finishing/WarehouseStockReceived/WarehouseStockreceivedCreate"
  )
);

const WarehouseStockreceivedScanCreate = React.lazy(() =>
  import(
    "./views/Finishing/WarehouseStockReceivedScan/WarehouseStockreceivedScanCreate"
  )
);

const InspectionList = React.lazy(() =>
  import("./views/Finishing/Inspection/InspectionList")
);

const InspectionCreate = React.lazy(() =>
  import("./views/Finishing/Inspection/InspectionCreate")
);

const PackingEdit = React.lazy(() =>
  import("./views/Finishing/Packing/PackingEdit")
);
const InspectionOfferList = React.lazy(() =>
  import("./views/Finishing/InspectionOffer/InspectionOfferList")
);
const InspectionOfferCreate = React.lazy(() =>
  import("./views/Finishing/InspectionOffer/InspectionOfferCreate")
);
const InspectionOfferEdit = React.lazy(() =>
  import("./views/Finishing/InspectionOffer/InspectionOfferEdit")
);

const RecheckList = React.lazy(() =>
  import("./views/Finishing/ReCheck/RecheckList")
);
const RecheckCreate = React.lazy(() =>
  import("./views/Finishing/ReCheck/RecheckCreate")
);
const RecheckEdit = React.lazy(() =>
  import("./views/Finishing/ReCheck/RecheckEdit")
);

const ChallanApprovalList = React.lazy(() =>
  import("./views/Finishing/ChallanApproval/ChallanApprovalList")
);
const ChallanEntryList = React.lazy(() =>
  import("./views/Finishing/ChallanEntry/ChallanEntryList")
);
const ChallanEntryCreate = React.lazy(() =>
  import("./views/Finishing/ChallanEntry/ChallanEntryCreate")
);
const ChallanEntryEdit = React.lazy(() =>
  import("./views/Finishing/ChallanEntry/ChallanEntryEdit")
);

const ManualChallanEntryList = React.lazy(() =>
  import("./views/Finishing/ManualChallanEntry/ManualChallanEntryList")
);
const ManualChallanEntryCreate = React.lazy(() =>
  import("./views/Finishing/ManualChallanEntry/ManualChallanEntryCreate")
);
const ManualChallanEntryEdit = React.lazy(() =>
  import("./views/Finishing/ManualChallanEntry/ManualChallanEntryEdit")
);

const CreatePolyEntry = React.lazy(() =>
  import("./views/Finishing/PolyEntry/CreatePolyEntry")
);
const EditPolyEntry = React.lazy(() =>
  import("./views/Finishing/PolyEntry/EditPolyEntry")
);
const PloyEntryList = React.lazy(() =>
  import("./views/Finishing/PolyEntry/PloyEntryList")
);
const CreateFullPolyCompletion = React.lazy(() =>
  import("./views/Finishing/FullPolyCompletion/CreateFullPolyCompletion")
);
const EditFullPolyCompletion = React.lazy(() =>
  import("./views/Finishing/FullPolyCompletion/EditFullPolyCompletion")
);
const FullPolyCompletionList = React.lazy(() =>
  import("./views/Finishing/FullPolyCompletion/FullPolyCompletionList")
);

const CreatePackingEntry = React.lazy(() =>
  import("./views/Finishing/PackingList/CreatePackingEntry")
);
const EditPackingEntry = React.lazy(() =>
  import("./views/Finishing/PackingList/EditPackingEntry")
);
const PackingEntryList = React.lazy(() =>
  import("./views/Finishing/PackingList/PackingEntryList")
);

const CreateCustomInformation = React.lazy(() =>
  import(
    "../src/views/Finishing/Setup/CustomInformation/CreateCustomInformation"
  )
);

const CustomInformationList = React.lazy(() =>
  import("../src/views/Finishing/Setup/CustomInformation/CustomInformationList")
);

const EditCustomInformation = React.lazy(() =>
  import("../src/views/Finishing/Setup/CustomInformation/EditCustomInformation")
);

const CreateBuyerConProj = React.lazy(() =>
  import("../src/views/Setup/BsBuyerConProj/CreateBuyerConProj")
);
const EditBuyerConProj = React.lazy(() =>
  import("../src/views/Setup/BsBuyerConProj/EditBuyerConProj")
);
const BuyerConProjList = React.lazy(() =>
  import("../src/views/Setup/BsBuyerConProj/BuyerConProjList")
);

const DepotCreate = React.lazy(() =>
  import("../src/views/Finishing/Setup/Depot/DepotCreate")
);

const DepotEdit = React.lazy(() =>
  import("../src/views/Finishing/Setup/Depot/DepotEdit")
);

const DepotList = React.lazy(() =>
  import("../src/views/Finishing/Setup/Depot/DepotList")
);

const CnfCreate = React.lazy(() =>
  import("../src/views/Finishing/Setup/CNF/CnfCreate")
);

const CnfEdit = React.lazy(() =>
  import("../src/views/Finishing/Setup/CNF/CnfEdit")
);

const CnfList = React.lazy(() =>
  import("../src/views/Finishing/Setup/CNF/CnfList")
);

const ForwarderCreate = React.lazy(() =>
  import("../src/views/Finishing/Setup/Forwarder/ForwarderCreate")
);

const ForwarderEdit = React.lazy(() =>
  import("../src/views/Finishing/Setup/Forwarder/ForwarderEdit")
);

const ForwarderList = React.lazy(() =>
  import("../src/views/Finishing/Setup/Forwarder/ForwarderList")
);

const TransportCompanyCreate = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportCompany/TransportCompanyCreate")
);

const TransportCompanyEdit = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportCompany/TransportCompanyEdit")
);

const TransportCompanyList = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportCompany/TransportCompanyList")
);

const TransportLicenseCreate = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportLicense/TransportLicenseCreate")
);

const TransportLicenseEdit = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportLicense/TransportLicenseEdit")
);

const TransportLicenseList = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportLicense/TransportLicenseList")
);

const TransportCoverVanCreate = React.lazy(() =>
  import(
    "../src/views/Finishing/Setup/TransportCoverVan/TransportCoverVanCreate"
  )
);

const TransportCoverVanEdit = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportCoverVan/TransportCoverVanEdit")
);

const TransportCoverVanList = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportCoverVan/TransportCoverVanList")
);

const TransportDriverCreate = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportDriver/TransportDriverCreate")
);

const TransportDriverEdit = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportDriver/TransportDriverEdit")
);

const TransportDriverList = React.lazy(() =>
  import("../src/views/Finishing/Setup/TransportDriver/TransportDriverList")
);

const PlanBoardRearrange = React.lazy(() =>
  import("../src/views/PlanningBoard/PlanBoardRearrange/PlanBoardRearranges")
);

//Finishing Report Route

const PolyDetailsReport = React.lazy(() =>
  import("../src/reports/Finishing/PolyDetailsReport")
);

const FloorWisePolyCartonReport = React.lazy(() =>
  import("../src/reports/Finishing/FloorWisePolyCartonSumReport")
);

const PoWisePolyReport = React.lazy(() =>
  import("../src/reports/Finishing/PoWisePolyReport")
);

const PolySummaryReport = React.lazy(() =>
  import("../src/reports/Finishing/PolySummaryReport")
);

const PolyPackingSummary = React.lazy(() =>
  import("../src/reports/Finishing/PolyPackingSummary")
);

const PackingSummary = React.lazy(() =>
  import("../src/reports/Finishing/PackingSummary")
);

const PackingReport = React.lazy(() =>
  import("../src/reports/Finishing/PackingReport")
);

const StickerScanCheck = React.lazy(() =>
  import("../src/reports/Finishing/StickerScanCheck")
);

const DateWisePolyDetailsReport = React.lazy(() =>
  import("../src/reports/Finishing/DateWisePolyDetailsReport")
);

const SendFinishGoodsReport = React.lazy(() =>
  import("../src/reports/Finishing/SendFinishGoodsReport")
);
const PoTransferReport = React.lazy(() =>
  import("../src/reports/Finishing/PoTransferReport")
);
const RealPoConvertReport = React.lazy(() =>
  import("../src/reports/Finishing/RealPoConvertReport")
);
const WarehouseStockReceivedReport = React.lazy(() =>
  import("../src/reports/Finishing/WarehouseStockReceived")
);

const WHStockReceivedSummaryRpt = React.lazy(() =>
  import("../src/reports/Finishing/WHStockReceivedSummary")
);

const DateWisePolyHourlyReport = React.lazy(() =>
  import("../src/reports/Finishing/DateWisePolyHourlyReport")
);

const PoTransfer = React.lazy(() =>
  import("./views/Finishing/PoTransfer/PoTransfer")
);

const PoTransferOrderCreate = React.lazy(() =>
  import("./views/Finishing/PoTransfer/PoTransferOrderCreate")
);

const WHSeasonTransferCreate = React.lazy(() =>
  import("./views/Finishing/WHSeasonTransfer/WHSeasonTransferCreate")
);

const InspectionOffer = React.lazy(() =>
  import("../src/reports/Finishing/InspectionOffer")
);

const WarehouseStockBalance = React.lazy(() =>
  import("../src/reports/Finishing/WarehouseStockBalance")
);
const MusokChallan = React.lazy(() =>
  import("../src/reports/Finishing/MusokChallan")
);
const Musok62 = React.lazy(() => import("../src/reports/Finishing/Musok62"));

const GPSTrackerReport = React.lazy(() =>
  import("../src/reports/Finishing/GPSTrackerReport")
);

const CargoDispatchAlterReport = React.lazy(() =>
  import("../src/reports/Finishing/CargoDispatchAlterReport")
);

const CombinedPackingList = React.lazy(() =>
  import("../src/reports/Finishing/CombinedPackingList")
);

const WarehouseLocationCreate = React.lazy(() =>
  import("../src/views/Store/Setup/WarehouseLocation/WarehouseLocationCreate")
);
const WarehouseLocationEdit = React.lazy(() =>
  import("../src/views/Store/Setup/WarehouseLocation/WarehouseLocationEdit")
);
const WarehouseLocationList = React.lazy(() =>
  import("../src/views/Store/Setup/WarehouseLocation/WarehouseLocationList")
);

// Opex start

const OpxBoardMgt = React.lazy(() =>
  import("./views/Opex/OpxBoardMgt/OpxBoardMgt")
);
const OpxBoard = React.lazy(() => import("./views/Opex/OpxBoard/OpxBoard"));

const ProblemTypeCrete = React.lazy(() =>
  import("./views/Opex/OpexSetup/ProblemTypeCrete")
);
const DeptDeptHeadCreate = React.lazy(() =>
  import("./views/Opex/OpexSetup/DeptDeptHead/DeptDeptHeadCreate")
);

const ProblemTypeEdit = React.lazy(() =>
  import("./views/Opex/OpexSetup/ProblemTypeEdit")
);

const ProblemTypeList = React.lazy(() =>
  import("./views/Opex/OpexSetup/ProblemTypeList")
);

const ProblemCollectionCreate = React.lazy(() =>
  import(
    "./views/Opex/ProblemCollection&Solution/Problem/ProblemCollectionCreate"
  )
);
const ProblemCollectionEdit = React.lazy(() =>
  import(
    "./views/Opex/ProblemCollection&Solution/Problem/ProblemCollectionEdit"
  )
);
const ProblemCollectionList = React.lazy(() =>
  import(
    "./views/Opex/ProblemCollection&Solution/Problem/ProblemCollectionList"
  )
);
const Solution = React.lazy(() =>
  import("./views/Opex/ProblemCollection&Solution/Solution/Solution")
);
const OpxReport = React.lazy(() => import("./views/Opex/OpxReport/OpxReport"));

// Opex End

const ShipmentDetailsReport = React.lazy(() =>
  import("../src/reports/Finishing/ShipmentDetails")
);

const DateWiseChallanReport = React.lazy(() =>
  import("../src/reports/Finishing/DateWiseChallanReport")
);
const WareHouseLinePrintReport = React.lazy(() =>
  import("../src/reports/Finishing/WareHouseLinePrintReport")
);
const WarehouseLineSummary = React.lazy(() =>
  import("../src/reports/Finishing/WarehouseLineSummary")
);
const ChallanTrackReport = React.lazy(() =>
  import("../src/reports/Finishing/ChallanTrackReport")
);

const ShipmentDetailsManualReport = React.lazy(() =>
  import("../src/reports/Finishing/ShipmentDetailsManual")
);

const SOSLCustomSampleReport = React.lazy(() =>
  import("../src/reports/Finishing/SOSLCustomSampleReport")
);

const ShipmentByDateReport = React.lazy(() =>
  import("../src/reports/Finishing/ShipmentByDate")
);

const ShipmentViberReport = React.lazy(() =>
  import("../src/reports/Finishing/ShipmentViberReport")
);

const ViberPhotoReport = React.lazy(() =>
  import("../src/reports/Finishing/ViberPhotoReport")
);

const DateWisePolyEfficiencyReport = React.lazy(() =>
  import("../src/reports/Finishing/DateWisePolyEfficiency")
);

/******************************************************************/
/******************************************************************/
/**********************Store Const Start***************************/
/******************************************************************/
/******************************************************************/
/*const MeasurementUnitCreate = React.lazy(() =>
  import("../src/views/Store/Setup/MeasurementUnit/MeasurementUnitCreate")
);
const MeasurementUnitEdit = React.lazy(() =>
  import("../src/views/Store/Setup/MeasurementUnit/MeasurementUnitEdit")
);
const MeasurementUnitList = React.lazy(() =>
  import("../src/views/Store/Setup/MeasurementUnit/MeasurementUnitList")
);

const TransportTypeCreate = React.lazy(() =>
  import("../src/views/Store/Setup/TransportType/TransportTypeCreate")
);
const TransportTypeEdit = React.lazy(() =>
  import("../src/views/Store/Setup/TransportType/TransportTypeEdit")
);
const TransportTypeList = React.lazy(() =>
  import("../src/views/Store/Setup/TransportType/TransportTypeList")
);

const WashTypeCreate = React.lazy(() =>
  import("../src/views/Store/Setup/WashType/WashTypeCreate")
);
const WashTypeEdit = React.lazy(() =>
  import("../src/views/Store/Setup/WashType/WashTypeEdit")
);
const WashTypeList = React.lazy(() =>
  import("../src/views/Store/Setup/WashType/WashTypeList")
);

const BrandCreate = React.lazy(() =>
  import("../src/views/Store/Setup/Brand/BrandCreate")
);
const BrandEdit = React.lazy(() =>
  import("../src/views/Store/Setup/Brand/BrandEdit")
);
const BrandList = React.lazy(() =>
  import("../src/views/Store/Setup/Brand/BrandList")
);

const SupplierCreate = React.lazy(() =>
  import("../src/views/Store/Setup/Supplier/SupplierCreate")
);
const SupplierEdit = React.lazy(() =>
  import("../src/views/Store/Setup/Supplier/SupplierEdit")
);
const SupplierList = React.lazy(() =>
  import("../src/views/Store/Setup/Supplier/SupplierList")
);

const StoreTypeCreate = React.lazy(() =>
  import("../src/views/Store/Setup/StoreType/StoreTypeCreate")
);
const StoreTypeEdit = React.lazy(() =>
  import("../src/views/Store/Setup/StoreType/StoreTypeEdit")
);
const StoreTypeList = React.lazy(() =>
  import("../src/views/Store/Setup/StoreType/StoreTypeList")
);

const StoreCreate = React.lazy(() =>
  import("../src/views/Store/Setup/Store/StoreCreate")
);
const StoreEdit = React.lazy(() =>
  import("../src/views/Store/Setup/Store/StoreEdit")
);
const StoreMainList = React.lazy(() =>
  import("../src/views/Store/Setup/Store/StoreList")
);

const ItemGroupCreate = React.lazy(() =>
  import("../src/views/Store/Setup/ItemGroup/ItemGroupCreate")
);
const ItemGroupEdit = React.lazy(() =>
  import("../src/views/Store/Setup/ItemGroup/ItemGroupEdit")
);
const ItemGroupList = React.lazy(() =>
  import("../src/views/Store/Setup/ItemGroup/ItemGroupList")
);

const ItemCategoryCreate = React.lazy(() =>
  import("../src/views/Store/Setup/ItemCategory/ItemCategoryCreate")
);
const ItemCategoryEdit = React.lazy(() =>
  import("../src/views/Store/Setup/ItemCategory/ItemCategoryEdit")
);
const ItemCategoryList = React.lazy(() =>
  import("../src/views/Store/Setup/ItemCategory/ItemCategoryList")
);

const ItemCreate = React.lazy(() =>
  import("../src/views/Store/Setup/Item/ItemCreate")
);
const ItemEdit = React.lazy(() =>
  import("../src/views/Store/Setup/Item/ItemEdit")
);
const ItemMainList = React.lazy(() =>
  import("../src/views/Store/Setup/Item/ItemList")
);

const ItemColorCreate = React.lazy(() =>
  import("../src/views/Store/Setup/Color/ColorCreate")
);
const ItemColorEdit = React.lazy(() =>
  import("../src/views/Store/Setup/Color/ColorEdit")
);
const ItemColorList = React.lazy(() =>
  import("../src/views/Store/Setup/Color/ColorList")
);

const RequirementSheetCreate = React.lazy(() =>
  import("../src/views/Store/RequirementSheet/RequirementSheetCreate")
);
const RequirementSheetEdit = React.lazy(() =>
  import("../src/views/Store/RequirementSheet/RequirementSheetEdit")
);
const RequirementSheetList = React.lazy(() =>
  import("../src/views/Store/RequirementSheet/RequirementSheetList")
);

const PPMeetingStatusCreate = React.lazy(() =>
  import("../src/views/Store/PPMeetingStatus/PPMeetingStatusCreate")
);
const PPMeetingStatusEdit = React.lazy(() =>
  import("../src/views/Store/PPMeetingStatus/PPMeetingStatusEdit")
);
const PPMeetingStatusList = React.lazy(() =>
  import("../src/views/Store/PPMeetingStatus/PPMeetingStatusList")
);

const MerchantSampleRequisitionCreate = React.lazy(() =>
  import(
    "../src/views/FactoryMerchandising/Prouction/MerchantSampleRequisitionCreate"
  )
);
const MerchantSampleRequisitionEdit = React.lazy(() =>
  import(
    "../src/views/FactoryMerchandising/Prouction/MerchantSampleRequisitionEdit"
  )
);
const MerchantSampleRequisitionView = React.lazy(() =>
  import(
    "../src/views/FactoryMerchandising/Prouction/MerchantSampleRequisitionView"
  )
);
const MerchantSampleRequisitionList = React.lazy(() =>
  import(
    "../src/views/FactoryMerchandising/Prouction/MerchantsampleRequisitionList"
  )
);

const MerchantSampleRequisitionApproval = React.lazy(() =>
  import(
    "../src/views/FactoryMerchandising/Prouction/MerchantSampleRequisitionApproval"
  )
);

const RequirementSheetRpt = React.lazy(() =>
  import("../src/reports/Store/RequirementSheetListRpt")
);
const GoodsReceivedReport = React.lazy(() =>
  import("../src/reports/Store/GoodsReceivedReport")
);
const RequisionListReport = React.lazy(() =>
  import("../src/reports/Store/RequisionListReport")
);
const MrcntMaterialStatus = React.lazy(() =>
  import("../src/reports/Store/MrcntMaterialStatus")
);
const RequirementSheetDetailRpt = React.lazy(() =>
  import("../src/reports/Store/RequirementSheetDetailRpt")
);
const GrnReport = React.lazy(() => import("../src/reports/Store/GrnReport"));

const StoreStockBalance = React.lazy(() =>
  import("../src/reports/Store/StoreStockBalance")
);

const CheckBalanceWithOrder = React.lazy(() =>
  import("../src/reports/Store/CheckBalanceWithOrder")
);

const WarehouseItemCheck = React.lazy(() =>
  import("../src/reports/Finishing/WarehouseItemCheck")
);

const QualityAssurance = React.lazy(() =>
  import("../src/reports/QualityAssuranceReport/QualityAssurance")
);

const MillPerformance = React.lazy(() =>
  import("../src/reports/QualityAssuranceReport/MillPerformance")
);

const QualityOfFabric = React.lazy(() =>
  import("../src/reports/QualityAssuranceReport/QualityOfFabric")
);

const GsmAndShrinkageReport = React.lazy(() =>
  import("../src/reports/QualityAssuranceReport/GsmAndShrinkage")
);

const ShrinkageReport = React.lazy(() =>
  import("../src/reports/QualityAssuranceReport/ShrinkageReport")
);

const CsvAndShadeReport = React.lazy(() =>
  import("../src/reports/QualityAssuranceReport/CsvAndShade")
);

const GrnCreate = React.lazy(() => import("../src/views/Store/GRN/GrnCreate"));
const GrnEdit = React.lazy(() => import("../src/views/Store/GRN/GrnEdit"));
const GrnList = React.lazy(() => import("../src/views/Store/GRN/GrnList"));

const AccessoriesIssueCreate = React.lazy(() =>
  import("../src/views/Store/AccessoriesIssue/AccessoriesIssueCreate")
);
const AccessoriesIssueEdit = React.lazy(() =>
  import("../src/views/Store/AccessoriesIssue/AccessoriesIssueEdit")
);
const AccessoriesIssueList = React.lazy(() =>
  import("../src/views/Store/AccessoriesIssue/AccessoriesIssueList")
);

const GrnIssueCreate = React.lazy(() =>
  import("../src/views/Store/GrnIssue/GrnIssueCreate")
);
const GrnIssueEdit = React.lazy(() =>
  import("../src/views/Store/GrnIssue/GrnIssueEdit")
);
const GrnIssueList = React.lazy(() =>
  import("../src/views/Store/GrnIssue/GrnIssueList")
);

const BuyerWiseFactoryCreate = React.lazy(() =>
  import("../src/views/PPC/Wash/BuyerWiseFactory/BuyerWiseFactoryCreate")
);
const BuyerWiseFactoryEdit = React.lazy(() =>
  import("../src/views/PPC/Wash/BuyerWiseFactory/BuyerWiseFactoryEdit")
);
const BuyerWiseFactoryList = React.lazy(() =>
  import("../src/views/PPC/Wash/BuyerWiseFactory/BuyerWiseFactoryList")
);

const SendToWashCreate = React.lazy(() =>
  import("../src/views/PPC/Wash/SendToWash/SendToWashCreate")
);
const SendToWashEdit = React.lazy(() =>
  import("../src/views/PPC/Wash/SendToWash/SendToWashEdit")
);
const SendToWashList = React.lazy(() =>
  import("../src/views/PPC/Wash/SendToWash/SendToWashList")
);

const GatepassListList = React.lazy(() =>
  import("./views/PPC/Wash/GatepassCheck/GatepassListList")
);

const WashReceiveSummaryCreate = React.lazy(() =>
  import("../src/views/PPC/Wash/WashReceiveSummary/WashReceiveSummaryCreate")
);
const WashReceiveSummaryEdit = React.lazy(() =>
  import("../src/views/PPC/Wash/WashReceiveSummary/WashReceiveSummaryEdit")
);
const WashReceiveSummaryList = React.lazy(() =>
  import("../src/views/PPC/Wash/WashReceiveSummary/WashReceiveSummaryList")
);

// const WashTypeCreate = React.lazy(() =>
//   import("../src/views/PPC/Wash/WashType/WashTypeCreate")
// );
// const WashTypeEdit = React.lazy(() =>
//   import("../src/views/PPC/Wash/WashType/WashTypeEdit")
// );
// const WashTypeList = React.lazy(() =>
//   import("../src/views/PPC/Wash/WashType/WashTypeList")
// );

const StylewiseWashDeclareCreate = React.lazy(() =>
  import(
    "../src/views/PPC/Wash/StylewiseWashDeclare/StylewiseWashDeclareCreate"
  )
);
const StylewiseWashDeclareEdit = React.lazy(() =>
  import("../src/views/PPC/Wash/StylewiseWashDeclare/StylewiseWashDeclareEdit")
);
const StylewiseWashDeclareList = React.lazy(() =>
  import("../src/views/PPC/Wash/StylewiseWashDeclare/StylewiseWashDeclareList")
);

const GoodsReceiveWithDate = React.lazy(() =>
  import("../src/reports/Store/GoodsReceiveWithDate")
);

const FabricStockTransferCreate = React.lazy(() =>
  import("../src/views/Store/FabricStockTransfer/FabricStockTransferCreate")
);
const FabricStockTransferEdit = React.lazy(() =>
  import("../src/views/Store/FabricStockTransfer/FabricStockTransferEdit")
);
const FabricStockTransferList = React.lazy(() =>
  import("../src/views/Store/FabricStockTransfer/FabricStockTransferList")
);

const RollCreate = React.lazy(() =>
  import("../src/views/Store/Roll/RollCreate")
);
const RollEdit = React.lazy(() => import("../src/views/Store/Roll/RollEdit"));
const RollList = React.lazy(() => import("../src/views/Store/Roll/RollList"));

const GrnInspectionCreate = React.lazy(() =>
  import("../src/views/Store/GrnInspection/GrnInspectionCreate")
);
const GrnInspectionEdit = React.lazy(() =>
  import("../src/views/Store/GrnInspection/GrnInspectionEdit")
);
const GrnInspectionList = React.lazy(() =>
  import("../src/views/Store/GrnInspection/GrnInspectionList")
);

const InspectionByScanCreate = React.lazy(() =>
  import("../src/views/Store/InspectionByScan/InspectionByScanCreate")
);
const InspectionByScanEdit = React.lazy(() =>
  import("../src/views/Store/InspectionByScan/InspectionByScanEdit")
);
const InspectionByScanList = React.lazy(() =>
  import("../src/views/Store/InspectionByScan/InspectionByScanList")
);

const CommonItemCreate = React.lazy(() =>
  import("./views/Store/CommonItemReceive/CommonItemReceiveCreate")
);
const CommonItemEdit = React.lazy(() =>
  import("./views/Store/CommonItemReceive/CommonItemReceiveEdit")
);
const CommonItemList = React.lazy(() =>
  import("./views/Store/CommonItemReceive/CommonItemReceiveList")
);

const CommonItemIssueCreate = React.lazy(() =>
  import("./views/Store/CommonItemIssue/CommonItemIssueCreate")
);
const CommonItemIssueEdit = React.lazy(() =>
  import("./views/Store/CommonItemIssue/CommonItemIssueEdit")
);
const CommonItemIssueList = React.lazy(() =>
  import("./views/Store/CommonItemIssue/CommonItemIssueList")
);

const GsmAndShrinkageCreate = React.lazy(() =>
  import("../src/views/Store/GsmAndShrinkage/GsmAndShrinkageCreate")
);
const GsmAndShrinkageEdit = React.lazy(() =>
  import("../src/views/Store/GsmAndShrinkage/GsmAndShrinkageEdit")
);
const GsmAndShrinkageList = React.lazy(() =>
  import("../src/views/Store/GsmAndShrinkage/GsmAndShrinkageList")
);

const InspectionEdit = React.lazy(() =>
  import("../src/views/Store/InspectionStatusUpdate/InspectionEdit")
);
const Inspection = React.lazy(() =>
  import("../src/views/Store/InspectionStatusUpdate/InspectionList")
);

const StoreGoodsReceivedCreate = React.lazy(() =>
  import("../src/views/Store/StoreGoodsReceived/StoreGoodsReceivedCreate")
);
const StoreGoodsReceivedEdit = React.lazy(() =>
  import("../src/views/Store/StoreGoodsReceived/StoreGoodsReceivedEdit")
);
const StoreGoodsReceivedList = React.lazy(() =>
  import("../src/views/Store/StoreGoodsReceived/StoreGoodsReceivedList")
);

const RealPoCreate = React.lazy(() =>
  import("./views/Finishing/RealPoConvert/RealPoCreate")
);

const RealPoEdit = React.lazy(() =>
  import("./views/Finishing/RealPoConvert/RealPoEdit")
);

const RealPoList = React.lazy(() =>
  import("./views/Finishing/RealPoConvert/RealPoList")
);

const RealPoConvertBack = React.lazy(() =>
  import("./views/Finishing/RealPoConvertBack/RealPoConvertBackProcess")
);

const MGMTReport = React.lazy(() =>
  import("../src/reports/MGMTReport/MGMTReport")
);

const CutToShip = React.lazy(() =>
  import("../src/reports/MGMTReport/CutToShip")
);

const EffiDapProcess = React.lazy(() =>
  import("./views/IE/EFFIDAP/EffiDapProcess")
);

const HODataProess = React.lazy(() =>
  import("./views/Production/ProductionOrder/HO_PO_Mgmt/Ho_data_process")
);

const InvoiceReceivedCreate = React.lazy(() =>
  import("../src/views/Store/Setup/InvoiceReceived/InvoiceReceivedCreate")
);
const InvoiceReceivedEdit = React.lazy(() =>
  import("../src/views/Store/Setup/InvoiceReceived/InvoiceReceivedEdit")
);
const InvoiceReceivedList = React.lazy(() =>
  import("../src/views/Store/Setup/InvoiceReceived/InvoiceReceivedList")
);
*/

/******************************************************************/
/******************************************************************/
/***********************Store Const End****************************/
/******************************************************************/
/******************************************************************/

/******************************************************************/
/******************************************************************/
/********************Fair Shop Const Start*************************/
/******************************************************************/
/******************************************************************/

const CreateMesurementUnit = React.lazy(() =>
  import("../src/views/FairShop/Setup/MesurementUnit/CreateMesurementUnit")
);
const EditMesurementUnit = React.lazy(() =>
  import("../src/views/FairShop/Setup/MesurementUnit/EditMesurementUnit")
);
const MesurementUnitList = React.lazy(() =>
  import("../src/views/FairShop/Setup/MesurementUnit/MesurementUnitList")
); 

const CreateFSMBrand = React.lazy(() =>
  import("../src/views/FairShop/Setup/Brand/CreateBrand")
);
const EditFSMBrand = React.lazy(() =>
  import("../src/views/FairShop/Setup/Brand/EditBrand")
);
const FSMBrandList = React.lazy(() =>
  import("../src/views/FairShop/Setup/Brand/BrandList")
);

const CreateFSMItem = React.lazy(() =>
  import("../src/views/FairShop/Setup/Item/CreateItem")
);
const EditFSMItem = React.lazy(() =>
  import("../src/views/FairShop/Setup/Item/EditItem")
);
const FSMItemList = React.lazy(() =>
  import("../src/views/FairShop/Setup/Item/ItemList")
);

const CreateFSMHierarchy = React.lazy(() =>
  import("../src/views/FairShop/Setup/Hierarchy/CreateHierarchy")
);
const EditFSMHierarchy = React.lazy(() =>
  import("../src/views/FairShop/Setup/Hierarchy/EditHierarchy")
);
const FSMHierarchyList = React.lazy(() =>
  import("../src/views/FairShop/Setup/Hierarchy/HierarchyList")
);

const CreateFSMTransactionType = React.lazy(() =>
  import("../src/views/FairShop/Setup/TransactionType/CreateTransactionType")
);
const EditFSMTransactionType = React.lazy(() =>
  import("../src/views/FairShop/Setup/TransactionType/EditTransactionType")
);
const FSMTransactionTypeList = React.lazy(() =>
  import("../src/views/FairShop/Setup/TransactionType/TransactionTypeList")
);

const CreateFSMStore = React.lazy(() =>
  import("../src/views/FairShop/Setup/Store/CreateStore")
);
const EditFSMStore = React.lazy(() =>
  import("../src/views/FairShop/Setup/Store/EditStore")
);
const FSMStoreList = React.lazy(() =>
  import("../src/views/FairShop/Setup/Store/StoreList")
);

//Working By joy

const CreateFSMVoucherType = React.lazy(() =>
  import("../src/views/FairShop/Setup/VoucherType/CreateVoucherType")
);
const EditFSMVoucherType = React.lazy(() =>
  import("../src/views/FairShop/Setup/VoucherType/EditVoucherType")
);
const FSMVoucherTypeList = React.lazy(() =>
  import("../src/views/FairShop/Setup/VoucherType/VoucherTypeList")
);


const CreateFSMLocationMapping = React.lazy(() =>
  import("../src/views/FairShop/Setup/LocationMapping/CreateLocationMapping")
);
const EditFSMLocationMapping = React.lazy(() =>
  import("../src/views/FairShop/Setup/LocationMapping/EditLocationMapping")
);
const FSMLocationMappingList = React.lazy(() =>
  import("../src/views/FairShop/Setup/LocationMapping/LocationMappingList")
);

const CreateFSMPolySize = React.lazy(() =>
  import("../src/views/FairShop/Setup/ProcessCost/CreateProcessCost")
);
const EditFSMPolySize = React.lazy(() =>
  import("../src/views/FairShop/Setup/ProcessCost/EditProcessCost")
);
const FSMPolySizeList = React.lazy(() =>
  import("../src/views/FairShop/Setup/ProcessCost/ProcessCostList")
);

const CreateFSMStoreWiseItem = React.lazy(() =>
  import("../src/views/FairShop/Setup/StoreWiseItem/CreateStoreWiseItem")
);
const EditFSMStoreWiseItem = React.lazy(() =>
  import("../src/views/FairShop/Setup/StoreWiseItem/EditStoreWiseItem")
);
const FSMStoreWiseItemList = React.lazy(() =>
  import("../src/views/FairShop/Setup/StoreWiseItem/StoreWiseItemList")
);

const CreateFSMSalesRate = React.lazy(() =>
  import("../src/views/FairShop/SalesRate/CreateSalesRate")
);
const EditFSMSalesRate = React.lazy(() =>
  import("../src/views/FairShop/SalesRate/EditSalesRate")
);
const FSMSalesRateList = React.lazy(() =>
  import("../src/views/FairShop/SalesRate/SalesRateList")
);
const CreateFSMStockInventory = React.lazy(() =>
  import("../src/views/FairShop/StockInventory/CreateStockInventory")
);
const SetFSMStockLimit = React.lazy(() =>
  import("../src/views/FairShop/StockInventory/SalesStockLimit")
);
const FSMStockInventoryList = React.lazy(() =>
  import("../src/views/FairShop/StockInventory/StockInventoryList")
);

const CreateFSMAccounthead = React.lazy(() =>
  import("../src/views/FairShop/Setup/AccountHead/CreateAccountHead")
);
const EditFSMAccounthead = React.lazy(() =>
  import("../src/views/FairShop/Setup/AccountHead/EditAccountHead")
);
const FSMAccountheadList = React.lazy(() =>
  import("../src/views/FairShop/Setup/AccountHead/AccountHeadList")
);

//add shamim
const FSMTransaction = React.lazy(() =>
  import("../src/views/FairShop/Transaction/TransactionList")
);
const FSMOrderCollection = React.lazy(() =>
  import("../src/views/FairShop/Transaction/OrderCollection") 
);
const FSMOrderCollectionPOS = React.lazy(() =>
  import("../src/views/FairShop/Transaction/OrderCollectionPOS") 
);
const FSMSalesReturn = React.lazy(() =>
  import("../src/views/FairShop/Transaction/SalesReturnList")
);

const FSMSalesCancel = React.lazy(() =>
  import("../src/views/FairShop/Transaction/SalesCancel")
);

const FSMRequisition = React.lazy(() =>
  import("../src/views/FairShop/Transaction/RequisitionList")
);
const FSMAddToCart = React.lazy(() =>
  import("./views/FairShop/Transaction/AddToCart")   
);

const FSMCartList = React.lazy(() =>
  import("./views/FairShop/Transaction/CartList")    
);

const FSMOrderStation = React.lazy(() =>
  import("../src/views/FairShop/Transaction/OrderStation")
);
const FSMViewRequisition = React.lazy(() =>
  import("../src/views/FairShop/Transaction/RequisitionView")
);

const FSMConfirmation = React.lazy(() =>
  import("../src/views/FairShop/Approval/Confirmation/ConfirmationList")
);
const FSMMonthlyBillApproval = React.lazy(() =>
  import("../src/views/FairShop/Approval/MonthlyBillApproval")
);
const FSMViewConfirmation = React.lazy(() =>
  import("../src/views/FairShop/Approval/Confirmation/ConfirmationView")
);

const FSMDashboard = React.lazy(() => 
  import("../src/views/FairShop/Dashboard/DashboardList")  
);

const FSMMemberCreditAdd = React.lazy(() =>
  import("../src/views/FairShop/Approval/SalaryDeduction/MemberCreditAddList")
);
const FSMBillGenerate = React.lazy(() =>
  import("../src/views/FairShop/Approval/SalaryDeduction/BillGenerateAddList")
);

const FSMSalaryDeductionReset = React.lazy(() =>
  import(
    "../src/views/FairShop/Approval/SalaryDeduction/SalaryDeductionResetList"
  )
);
const FSMSalaryDeductionLocked = React.lazy(() =>
  import(
    "../src/views/FairShop/Approval/SalaryDeduction/SalaryDeductionLockedList"
  )
);
const FSMYearlyClosing = React.lazy(() =>
  import("../src/views/FairShop/Approval/SalaryDeduction/YearlyClosing")
);

const FSMLocationAssign = React.lazy(() =>
  import("../src/views/FairShop/Delivery/LocationAssign/LocationAssignList")
);
const FSMViewLocationAssign = React.lazy(() =>
  import("../src/views/FairShop/Delivery/LocationAssign/LocationAssignView")
);

const FSMPackaging = React.lazy(() =>
  import("../src/views/FairShop/PackagingManagement/PackagingList")
);
const FSMViewPackaging = React.lazy(() =>
  import("../src/views/FairShop/PackagingManagement/PackagingView")
);
const FSMDelivery = React.lazy(() =>
  import("../src/views/FairShop/Delivery/DeliveryList")
);
const FSMViewDelivery = React.lazy(() =>
  import("../src/views/FairShop/Delivery/DeliveryView")
);
const FSMDeliveryAutoPrint = React.lazy(() =>
  import("../src/views/FairShop/Delivery/DeliveryAutoPrint")
);
const FSMDlvryPoint = React.lazy(() =>
  import("../src/views/FairShop/Delivery/DeliveryPoint")
);
const FSMDlvryCheckPoint = React.lazy(() =>
  import("../src/views/FairShop/Delivery/DeliveryCheckPoint")
);

const FSMTransactionSummary = React.lazy(() =>
  import("../src/views/FairShop/Report/TransactionSummaryList")
);
const FSMInvoiceWiseReport = React.lazy(() =>
  import("../src/views/FairShop/Report/InvoiceWiseRptList")
);
const FSMStockSummaryReport = React.lazy(() =>
  import("./views/FairShop/Report/FSMStockSummaryReport")
);

//shamim Date:2024-09-03
//const FSMStockSummaryReportTest = React.lazy(() =>
 // import("./views/FairShop/Report/FSMStockSummaryReportTest")
//);
// EndShamim
const FSMItemWiseTransactionSummary = React.lazy(() =>
  import("../src/views/FairShop/Report/ItemWisetransactionSummaryList")
);
const FSMMonthlyDeductionList = React.lazy(() =>
  import("../src/views/FairShop/Report/MonthlyDeductionList")
);
const FSMMonthlyTransactionSummary = React.lazy(() =>
  import("../src/views/FairShop/Report/MonthlyTransactionSummary")
);
const FSMIndividualTransaction = React.lazy(() =>
  import("../src/views/FairShop/Report/IndividualTransaction")
);

const FSMSalesSummary = React.lazy(() =>
  import("../src/views/FairShop/Report/SalesSummary")
);
const FSMDeliverySlip = React.lazy(() =>
  import("../src/views/FairShop/Report/DeliverySlip")  
);

const FSMMonthlyBill = React.lazy(() => 
  import("../src/views/FairShop/Report/MonthlyBill")   
);

const FSMSalesSummaryWithItem = React.lazy(() =>
  import("../src/views/FairShop/Report/SalesSummaryWithItem")   
);

const FSMDailyPackingQty = React.lazy(() =>
  import("../src/views/FairShop/Report/DailyPackingQty")    
);

// Voucher-Report
const FSMVoucherList = React.lazy(() =>
  import("../src/views/FairShop/VoucherReport/VoucherList")   
);
const FSMVoucherDetails = React.lazy(() =>
  import("../src/views/FairShop/VoucherReport/VoucherDetails")   
);
const FSMLedger = React.lazy(() =>
  import("../src/views/FairShop/VoucherReport/SubLedger")    
);
const FSMTrailBalance = React.lazy(() =>
  import("../src/views/FairShop/VoucherReport/TrailBalance")    
);
// Policy Transaction

const CreateFSMEmployeeCredit = React.lazy(() =>
  import(
    "./views/FairShop/PolicyInformation/EmployeeCredit/CreateEmployeeCredit"
  )
);
const EditFSMEmployeeCredit = React.lazy(() =>
  import("./views/FairShop/PolicyInformation/EmployeeCredit/EditEmployeeCredit")
);
const FSMEmployeeCreditList = React.lazy(() =>
  import("./views/FairShop/PolicyInformation/EmployeeCredit/EmployeeCreditList")
);

const FSMVoucherTypeWiseAccountAssign = React.lazy(() =>
  import("./views/FairShop/PolicyInformation/VoucherTypeWiseAccountAssign")
);
const FSMVTWiseAccDRCR = React.lazy(() =>
  import("./views/FairShop/PolicyInformation/VTWiseAccDRCR")
);
const FSMWorkerAssignCategory = React.lazy(() =>
  import(
    "./views/FairShop/PolicyInformation/WorkerAssignedCategory"
  )
);
// Ladger Transaction
const FSMVoucherEntry = React.lazy(() =>
  import("./views/FairShop/VoucherEntry/VoucherEntry")
);
//------

/******************************************************************/
/******************************************************************/
/*********************Fair Shop Const End**************************/
/******************************************************************/
/******************************************************************/

// routes
const routes = [
  //{ path: '/', exact: true, name: "Home"  },
  {
    path: "/dashboard",
    name: "Dashboard",
    component: Dashboard,
    isPermission: "Dashboard",
  },
  {
    path: "/Error",
    name: "Error",
    component: Error,
    isPermission: "Error",
  },
  {
    path: "/security/usermanagement/user-list",
    exact: true,
    name: "Users List",
    component: UserList,
    isPermission: "UserList",
  },
  {
    path: "/security/usermanagement/create-user",
    exact: true,
    name: "Create User",
    component: CreateUser,
    isPermission: "CreateUser",
  },
  {
    path: "/security/usermanagement/edit-user/:Id",
    exact: true,
    name: "Edit User",
    component: EditUser,
    isPermission: "EditUser",
  },

  {
    path: "/security/menu/menu-list",
    exact: true,
    name: "MenuList",
    component: MenuList,
    isPermission: "MenuList",
  },
  {
    path: "/security/menu/create-menu",
    exact: true,
    name: "Create Menu",
    component: CreateMenu,
    isPermission: "CreateMenu",
  },
  {
    path: "/security/menu/edit-menu/:Id",
    exact: true,
    name: "Edit Menu",
    component: EditMenu,
    isPermission: "EditMenu",
  },

  {
    path: "/security/role/role-list",
    exact: true,
    name: "RoleList",
    component: RoleList,
    isPermission: "RoleList",
  },
  {
    path: "/security/role/create-role",
    exact: true,
    name: "Create Role",
    component: CreateRole,
    isPermission: "CreateRole",
  },
  {
    path: "/security/role/edit-role/:Id",
    exact: true,
    name: "Edit Role",
    component: EditRole,
    isPermission: "EditRole",
  },

  {
    path: "/security/usermenupermission/user-menupermission",
    exact: true,
    name: "User Menu Permission",
    component: UserMenuPermissionList,
    isPermission: "UserMenuPermissionList",
  },

  {
    path: "/security/employee/employee-list",
    exact: true,
    name: "Get Employee Information",
    component: EmployeeList,
    isPermission: "EmployeeList",
  }
  ,

  {
    path: "/security/employee/employee-deduction", 
    exact: true,
    name: "Get Employee Deduction",
    component: EmployeeDeduction,
    isPermission: "EmployeeDeduction",
  },

  {
    path: "/setup/department/department-list",
    exact: true,
    name: "Department List",
    component: DepartmentList,
    isPermission: "DepartmentList",
  },
  {
    path: "/setup/department/create-department",
    exact: true,
    name: "Create Department",
    component: CreateDepartment,
    isPermission: "CreateDepartment",
  },
  {
    path: "/setup/department/edit-department/:Id",
    exact: true,
    name: "Edit Department",
    component: EditDepartment,
    isPermission: "EditDepartment",
  },

  {
    path: "/setup/company/company-list",
    exact: true,
    name: "Company List",
    component: CompanyList,
    isPermission: "CompanyList",
  },
  {
    path: "/setup/company/create-company",
    exact: true,
    name: "Create Company",
    component: CreateCompany,
    isPermission: "CreateCompany",
  },
  {
    path: "/setup/company/edit-company/:Id",
    exact: true,
    name: "Edit Company",
    component: EditCompany,
    isPermission: "EditCompany",
  },

  {
    path: "/setup/unit/unit-list",
    exact: true,
    name: "Unit List",
    component: UnitList,
    isPermission: "UnitList",
  },
  {
    path: "/setup/unit/create-unit",
    exact: true,
    name: "Create Unit",
    component: CreateUnit,
    isPermission: "CreateUnit",
  },
  {
    path: "/setup/unit/edit-unit/:Id",
    exact: true,
    name: "Edit Unit",
    component: EditUnit,
    isPermission: "EditUnit",
  },

  {
    path: "/setup/floor/floor-list",
    exact: true,
    name: "Floor List",
    component: FloorList,
    isPermission: "FloorList",
  },
  {
    path: "/setup/floor/create-floor",
    exact: true,
    name: "Create Floor",
    component: CreateFloor,
    isPermission: "CreateFloor",
  },
  {
    path: "/setup/floor/edit-floor/:Id",
    exact: true,
    name: "Edit Floor",
    component: EditFloor,
    isPermission: "EditFloor",
  },

  {
    path: "/setup/line/line-list",
    exact: true,
    name: "Line List",
    component: LineList,
    isPermission: "LineList",
  },
  {
    path: "/setup/line/create-line",
    exact: true,
    name: "Create Line",
    component: CreateLine,
    isPermission: "CreateLine",
  },
  {
    path: "/setup/line/edit-line/:Id",
    exact: true,
    name: "Edit Line",
    component: EditLine,
    isPermission: "EditLine",
  },
  {
    path: "/setup/hubs/message",
    exact: true,
    name: "Notification Message",
    component: HubConnection,
    isPermission: "HubConnection", 
  },
  {
    path: "/setup/ItemGroup/ItemGroupList",
    exact: true,
    name: "Item Group List",
    component: ItemGroupList,
    isPermission: "ItemGroupList", 
  },
  /*
  {
    path: "/setup/buyer/buyer-list",
    exact: true,
    name: "Buyer List",
    component: BuyerList,
    isPermission: "BuyerList",
  },
  {
    path: "/setup/buyer/create-buyer",
    exact: true,
    name: "Create Buyer",
    component: CreateBuyer,
    isPermission: "CreateBuyer",
  },
  {
    path: "/setup/buyer/edit-buyer/:Id",
    exact: true,
    name: "Edit Buyer",
    component: EditBuyer,
    isPermission: "EditBuyer",
  },
  {
    path: "/setup/size/size-list",
    exact: true,
    name: "Size List",
    component: SizeList,
    isPermission: "SizeList",
  },
  {
    path: "/setup/size/create-size",
    exact: true,
    name: "Create Size",
    component: CreateSize,
    isPermission: "CreateSize",
  },
  {
    path: "/setup/size/edit-size/:Id",
    exact: true,
    name: "Edit Size",
    component: EditSize,
    isPermission: "EditSize",
  },

  {
    path: "/setup/calender/create-calender",
    exact: true,
    name: "Create Calender",
    component: CreateCalender,
    isPermission: "CreateCalender",
  },

  {
    path: "/setup/productionmachine/productionmachine-list",
    exact: true,
    name: "Production Machine List",
    component: ProductionMachineList,
    isPermission: "ProductionMachineList",
  },
  {
    path: "/setup/productionmachine/create-productionmachine",
    exact: true,
    name: "Create Production Machine",
    component: CreateProductionMachine,
    isPermission: "CreateProductionMachine",
  },
  {
    path: "/setup/productionmachine/edit-productionmachine/:Id",
    exact: true,
    name: "Edit Production Machine",
    component: EditProductionMachine,
    isPermission: "EditProductionMachine",
  },

  {
    path: "/setup/bsoperation/bsoperation-list",
    exact: true,
    name: "Basic Operation List",
    component: BsOperationList,
    isPermission: "BsOperationList",
  },
  {
    path: "/setup/bsoperation/create-bsoperation",
    exact: true,
    name: "Create Operation",
    component: CreateBsOperation,
    isPermission: "CreateBsOperation",
  },
  {
    path: "/setup/bsoperation/edit-bsoperation/:Id",
    exact: true,
    name: "Edit Operation",
    component: EditBsOperation,
    isPermission: "EditBsOperation",
  },

  {
    path: "/setup/item/item-list",
    exact: true,
    name: "Item List",
    component: ItemList,
    isPermission: "ItemList",
  },
  {
    path: "/setup/item/create-item",
    exact: true,
    name: "Create Item",
    component: CreateItem,
    isPermission: "CreateItem",
  },
  {
    path: "/setup/item/edit-item/:Id",
    exact: true,
    name: "Edit Item",
    component: EditItem,
    isPermission: "EditItem",
  },
  {
    path: "/setup/section/section-list",
    exact: true,
    name: "Section List",
    component: SectionList,
    isPermission: "SectionList",
  },
  {
    path: "/setup/section/create-section",
    exact: true,
    name: "Create Section",
    component: CreateSection,
    isPermission: "CreateSection",
  },
  {
    path: "/setup/section/edit-section/:Id",
    exact: true,
    name: "Edit Section",
    component: EditSection,
    isPermission: "EditSection",
  },
  {
    path: "/setup/subsection/subsection-list",
    exact: true,
    name: "SubSection List",
    component: SubSectionList,
    isPermission: "SubSectionList",
  },
  {
    path: "/setup/subsection/create-subsection",
    exact: true,
    name: "Create SubSection",
    component: CreateSubSection,
    isPermission: "CreateSubSection",
  },
  {
    path: "/setup/subsection/edit-subsection/:Id",
    exact: true,
    name: "Edit SubSection",
    component: EditSubSection,
    isPermission: "EditSubSection",
  },

  {
    path: "/setup/template/create-template",
    exact: true,
    name: "Create Template",
    component: CreateTemplate,
    isPermission: "CreateTemplate",
  },
  {
    path: "/ie/stylebulletin/stylebulletin-list",
    exact: true,
    name: "StyleBulletin List",
    component: ProcessBulletinList,
    isPermission: "ProcessBulletinList",
  },
  {
    path: "/ie/stylebulletin/create-stylebulletin",
    exact: true,
    name: "Create StyleBulletin",
    component: CreateprocessBulletin,
    isPermission: "CreateprocessBulletin",
  },
  {
    path: "/ie/stylebulletinupload/bulletin-upload-video",
    exact: true,
    name: "Upload Video",
    component: BulletinUploadVideo,
    isPermission: "BulletinUploadVideo",
  },
  {
    path: "/ie/stylebulletinupload/bulletin-upload-video-view",
    exact: true,
    name: "Upload Video View",
    component: BulletinUploadVideoView,
    isPermission: "BulletinUploadVideoView",
  },
  {
    path: "/ie/stylebulletin/edit-stylebulletin/:Id",
    exact: true,
    name: "Edit StyleBulletin",
    component: EditProcessBulletin,
    isPermission: "EditProcessBulletin",
  },
  {
    path: "/ie/stylebulletinapproval/stylebulletinapproval-list",
    exact: true,
    name: "StyleBulletin Approval List",
    component: ProcessBulletinApprovalList,
    isPermission: "ProcessBulletinApprovalList",
  },

  {
    path: "/ie/stylebulletinapproval/view-stylebulletinapproval/:Id",
    exact: true,
    name: "StyleBulletin Approval View",
    component: ProcessBulletinApprovalView,
    isPermission: "ProcessBulletinApprovalView",
  },

  {
    path: "/ie/line-paper-layout/create-line-paper-layout",
    exact: true,
    name: "Create Line Paper Layout",
    component: CreateOperatorProcessTag,
    isPermission: "CreateOperatorProcessTag",
  },

  {
    path: "/ie/line-paper-layout/line-paper-layout-list",
    exact: true,
    name: "Line Paper Layout List",
    component: OperatorProcessTagList,
    isPermission: "OperatorProcessTagList",
  },

  {
    path: "/ie/stylemanagement/stylemanagement-list",
    exact: true,
    name: "Style",
    component: StyleManagementList,
    isPermission: "StyleManagementList",
  },
  {
    path: "/ie/stylemanagement/create-stylemanagement",
    exact: true,
    name: "Create Style Management",
    component: CreateStyleManagement,
    isPermission: "CreateStyleManagement",
  },
  {
    path: "/ie/stylemanagement/edit-stylemanagement/:Id",
    exact: true,
    name: "Edit Style Management",
    component: EditStyleManagement,
    isPermission: "EditStyleManagement",
  },

  {
    path: "/production/production-order/production-order-list",
    exact: true,
    name: "Production Order List",
    component: ProductionOrderList,
    isPermission: "ProductionOrderList",
  },
  {
    path: "/production/production-order/create-production-order",
    exact: true,
    name: "Create Production-Order",
    component: CreateProductionOrder,
    isPermission: "CreateProductionOrder",
  },
  {
    path: "/production/production-order/upload-production-order",
    exact: true,
    name: "Upload Production-Order",
    component: ProductionOrderUpload,
    isPermission: "ProductionOrderUpload",
  },

  {
    path: "/production/production-order/production_order_Check",
    exact: true,
    name: "Check Production-Order",
    component: ProductionOrderCheck,
    isPermission: "ProductionOrderCheck",
  },
  {
    path: "/production/production-order/edit-production-order/:Id",
    exact: true,
    name: "Edit Production Order",
    component: EditProductionOrder,
    isPermission: "EditProductionOrder",
  },
  {
    path: "/production/head-office/head-office-list",
    exact: true,
    name: "Head Office PO List",
    component: HeadOfficeList,
    isPermission: "HeadOfficeList",
  },
  {
    path: "/production/managepo/masterpomgt",
    exact: true,
    name: "Extraction or Master or Forecast PO Management",
    component: CreateMasterPO,
    isPermission: "CreateMasterPO",
  },
  {
    path: "/setup/color/color-list",
    exact: true,
    name: "Color List",
    component: ColorList,
    isPermission: "ColorList",
  },
  {
    path: "/setup/color/create-color",
    exact: true,
    name: "Create Color",
    component: CreateColor,
    isPermission: "CreateColor",
  },
  {
    path: "/setup/color/edit-color/:Id",
    exact: true,
    name: "Edit Color",
    component: EditColor,
    isPermission: "EditColor",
  },
  {
    path: "/setup/season/season-list",
    exact: true,
    name: "Season List",
    component: SeasonList,
    isPermission: "SeasonList",
  },
  {
    path: "/setup/season/create-season",
    exact: true,
    name: "Create Season",
    component: CreateSeason,
    isPermission: "CreateSeason",
  },
  {
    path: "/setup/season/edit-season/:Id",
    exact: true,
    name: "Edit Season",
    component: EditSeason,
    isPermission: "EditSeason",
  },
  {
    path: "/setup/ordertype/ordertype-list",
    exact: true,
    name: "OrderType List",
    component: OrderTypeList,
    isPermission: "OrderTypeList",
  },
  {
    path: "/setup/ordertype/create-ordertype",
    exact: true,
    name: "Create OrderType",
    component: CreateOrderType,
    isPermission: "CreateOrderType",
  },
  {
    path: "/setup/ordertype/edit-ordertype/:Id",
    exact: true,
    name: "Edit OrderType",
    component: EditOrderType,
    isPermission: "EditOrderType",
  },
  {
    path: "/setup/currency/currency-list",
    exact: true,
    name: "Currency List",
    component: CurrencyList,
    isPermission: "CurrencyList",
  },
  {
    path: "/setup/currency/create-currency",
    exact: true,
    name: "Create Currency",
    component: CreateCurrency,
    isPermission: "CreateCurrency",
  },
  {
    path: "/setup/currency/edit-currency/:Id",
    exact: true,
    name: "Edit Currency",
    component: EditCurrency,
    isPermission: "EditCurrency",
  },
  {
    path: "/setup/paymentmethod/paymentmethod-list",
    exact: true,
    name: "PaymentMethod List",
    component: PaymentMethodList,
    isPermission: "PaymentMethodList",
  },
  {
    path: "/setup/paymentmethod/create-paymentmethod",
    exact: true,
    name: "Create PaymentMethod",
    component: CreatePaymentMethod,
    isPermission: "CreatePaymentMethod",
  },
  {
    path: "/setup/paymentmethod/edit-paymentmethod/:Id",
    exact: true,
    name: "Edit PaymentMethod",
    component: EditPaymentMethod,
    isPermission: "EditPaymentMethod",
  },
  {
    path: "/setup/destinationport/destinationport-list",
    exact: true,
    name: "DestinationPort List",
    component: DestinationPortList,
    isPermission: "DestinationPortList",
  },
  {
    path: "/setup/destinationport/create-destinationport",
    exact: true,
    name: "Create DestinationPort",
    component: CreateDestinationPort,
    isPermission: "CreateDestinationPort",
  },
  {
    path: "/setup/destinationport/edit-destinationport/:Id",
    exact: true,
    name: "Edit DestinationPort",
    component: EditDestinationPort,
    isPermission: "EditDestinationPort",
  },
  {
    path: "/setup/store/store-list",
    exact: true,
    name: "Store List",
    component: StoreList,
    isPermission: "StoreList",
  },
  {
    path: "/setup/store/create-store",
    exact: true,
    name: "Create Store",
    component: CreateStore,
    isPermission: "CreateStore",
  },
  {
    path: "/setup/store/edit-store/:Id",
    exact: true,
    name: "Edit Store",
    component: EditStore,
    isPermission: "EditStore",
  },
  {
    path: "/setup/shipmentmode/shipmentmode-list",
    exact: true,
    name: "ShipmentMode List",
    component: ShipmentModeList,
    isPermission: "ShipmentModeList",
  },
  {
    path: "/setup/shipmentmode/create-shipmentmode",
    exact: true,
    name: "Create ShipmentMode",
    component: CreateShipmentMode,
    isPermission: "CreateShipmentMode",
  },
  {
    path: "/setup/shipmentmode/edit-shipmentmode/:Id",
    exact: true,
    name: "Edit ShipmentMode",
    component: EditShipmentMode,
    isPermission: "EditShipmentMode",
  },
  {
    path: "/setup/deliveryport/deliveryport-list",
    exact: true,
    name: "DeliveryPort List",
    component: DeliveryPortList,
    isPermission: "DeliveryPortList",
  },
  {
    path: "/setup/deliveryport/create-deliveryport",
    exact: true,
    name: "Create DeliveryPort",
    component: CreateDeliveryPort,
    isPermission: "CreateDeliveryPort",
  },
  {
    path: "/setup/deliveryport/edit-deliveryport/:Id",
    exact: true,
    name: "Edit DeliveryPort",
    component: EditDeliveryPort,
    isPermission: "EditDeliveryPort",
  },
  {
    path: "/setup/loadingport/loadingport-list",
    exact: true,
    name: "Loading Port List",
    component: LoadingPortList,
    isPermission: "LoadingPortList",
  },
  {
    path: "/setup/loadingport/create-loadingport",
    exact: true,
    name: "Create LoadingPort",
    component: CreateLoadingPort,
    isPermission: "CreateLoadingPort",
  },
  {
    path: "/reports/pp/production_planning_summery",
    exact: true,
    name: "B.Wise Production Summary Report",
    component: BuyerwisepRroductionSummery,
    isPermission: "BuyerwisepRroductionSummery",
  },
  {
    path: "/setup/loadingport/edit-loadingport/:Id",
    exact: true,
    name: "Edit LoadingPort",
    component: EditLoadingPort,
    isPermission: "EditLoadingPort",
  },
  {
    path: "/reports/buyerreport/buyer-report",
    exact: true,
    name: "Paper Layout",
    component: BuyerReports,
    isPermission: "BuyerReports",
  },
  {
    path: "/setup/deliveryplace/deliveryplace-list",
    exact: true,
    name: "Delivery Place List",
    component: DeliveryPlaceList,
    isPermission: "DeliveryPlaceList",
  },
  {
    path: "/setup/deliveryplace/create-deliveryplace",
    exact: true,
    name: "Create Delivery Place",
    component: CreateDeliveryPlace,
    isPermission: "CreateDeliveryPlace",
  },
  {
    path: "/setup/deliveryplace/edit-deliveryplace/:Id",
    exact: true,
    name: "Edit Delivery Place",
    component: EditDeliveryPlace,
    isPermission: "EditDeliveryPlace",
  },
  {
    path: "/ie/paperlayout/create-paperlayout",
    exact: true,
    name: "Create Paper Layout",
    component: CreatePaperLayout,
    isPermission: "CreatePaperLayout",
  },

  {
    path: "/ie/paperlayout/paperlayout-list",
    exact: true,
    name: "PaperLayout List",
    component: PaperLayoutList,
    isPermission: "PaperLayoutList",
  },

  {
    path: "/ie/paperlayoutapproval/paperlayoutpending-list",
    exact: true,
    name: "PaperLayout Pending List",
    component: PaperLayoutPendingList,
    isPermission: "PaperLayoutPendingList",
  },

  {
    path: "/ie/paperlayoutapproval/view-paperlayoutapproval/:Id",
    exact: true,
    name: "PaperLayout Approval View",
    component: PaperLayoutApprovalView,
    isPermission: "PaperLayoutApprovalView",
  },
  {
    path: "/setup/destinationcountry/destinationcountry-list",
    exact: true,
    name: "DestinationCountry List",
    component: DestinationcountryList,
    isPermission: "DestinationcountryList",
  },
  {
    path: "/setup/destinationcountry/create-destinationcountry",
    exact: true,
    name: "Create DestinationCountry",
    component: CreateDestinationCountry,
    isPermission: "CreateDestinationCountry",
  },
  {
    path: "/setup/destinationcountry/edit-destinationcountry/:Id",
    exact: true,
    name: "Edit DestinationCountry",
    component: EditDestinationCountry,
    isPermission: "EditDestinationCountry",
  },

  {
    path: "/setup/destinationplace/destinationplace-list",
    exact: true,
    name: "DestinationPlace List",
    component: DestinationPlaceList,
    isPermission: "DestinationPlaceList",
  },
  {
    path: "/setup/destinationplace/create-destinationplace",
    exact: true,
    name: "Create DestinationPlace",
    component: CreateDestinationPlace,
    isPermission: "CreateDestinationPlace",
  },
  {
    path: "/setup/destinationplace/edit-destinationplace/:Id",
    exact: true,
    name: "Edit DestinationPlace",
    component: EditDestinationPlace,
    isPermission: "EditDestinationPlace",
  },

  {
    path: "/setup/captypegroup/captypegroup-list",
    exact: true,
    name: "Cap Type Group List",
    component: CaptypeGroupList,
    isPermission: "CaptypeGroupList",
  },
  {
    path: "/setup/captypegroup/create-captypegroup",
    exact: true,
    name: "Create Cap Type Group",
    component: CreateCaptypeGroup,
    isPermission: "CreateCaptypeGroup",
  },
  {
    path: "/setup/captypegroup/edit-captypegroup/:Id",
    exact: true,
    name: "Edit Cap Type Group",
    component: EditCaptypeGroup,
    isPermission: "EditCaptypeGroup",
  },

  {
    path: "/setup/shippingstatus/shippingstatus-list",
    exact: true,
    name: "Shipping Status List",
    component: ShippingStatusList,
    isPermission: "ShippingStatusList",
  },
  {
    path: "/setup/shippingstatus/create-shippingstatus",
    exact: true,
    name: "Create Shipping Status",
    component: CreateShippingStatus,
    isPermission: "CreateShippingStatus",
  },
  {
    path: "/setup/shippingstatus/edit-shippingstatus/:Id",
    exact: true,
    name: "Edit Shipping Status",
    component: EditShippingStatus,
    isPermission: "EditShippingStatus",
  },
  {
    path: "/setup/FloorWiseLine/create-floorwiseline",
    exact: true,
    name: "Create Floor Wise Line",
    component: CreateFloorWiseLine,
    isPermission: "CreateFloorWiseLine",
  },

  {
    path: "/setup/BuyerWiseCompany/create-buyerwisecompany",
    exact: true,
    name: "Create Buyer Wise Company",
    component: CreateUpdateListBuyerWiseCompany,
    isPermission: "CreateFloorWiseLine",
  },

  {
    path: "/IE/StyleNotBulletinYet/Style-NotBulletinYetList",
    exact: true,
    name: "Style Not Bulletin Yet",
    component: StyleNotBulletinYetManagement,
    isPermission: "CreateFloorWiseLine",
  },
  {
    path: "/IE/LinePaperLayoutApproval/line-paper-layout-approval-list",
    exact: true,
    name: "Line Paper Layout Approval",
    component: LinePaperLayoutPandingList,
    isPermission: "LinePaperLayoutPandingList",
  },
  {
    path: "/IE/LinePaperLayoutApproval/line-paper-layout-view/:Id",
    exact: true,
    name: "Line Paper Layout View",
    component: LinePaperLayoutView,
    isPermission: "LinePaperLayoutView",
  },
  {
    path: "/Productionlanning/weeklyprojectionentry",
    exact: true,
    name: "Weekly Projection Entry",
    component: WeeklyProjectionEntry,
    isPermission: "WeeklyProjectionEntry",
  },
  {
    path: "/Productionlanning/monthlyprojectionEntry",
    exact: true,
    name: "Monthly Projection Entry",
    component: MonthlyProjectionEntry,
    isPermission: "MonthlyProjectionEntry",
  },
  {
    path: "/Productionlanning/monthlyprojectionviewentry",
    exact: true,
    name: "Monthly Projection View",
    component: MonthlyProjectionViewEntry,
    isPermission: "MonthlyProjectionViewEntry",
  },
  {
    path: "/reports/ie/paperlayout-report/:Id",
    exact: true,
    name: "Paper Layout Report",
    component: PaperlayoutReport,
    isPermission: "PaperlayoutReport",
  },
  {
    path: "/reports/ie/paperlayout-report-visual",
    exact: true,
    name: "Paper Layout Report Visual",
    component: PaperlayoutReportVisual,
    isPermission: "PaperlayoutReportVisual",
  },
  {
    path: "/Productionlanning/ProductionPlanningInitial",
    exact: true,
    name: "Production Planning Initial",
    component: ProductionPlanningInitial,
    isPermission: "ProductionPlanningInitial",
  },
  {
    path: "/reports/pp/order_summary",
    exact: true,
    name: "Order Summary Report",
    component: BuyerSeasonWiseTotalOrder,
    isPermission: "BuyerSeasonWiseTotalOrder",
  },
  {
    path: "/reports/IE/BuyerWiseStyleSMV",
    exact: true,
    name: "Buyer Wise Style SMV",
    component: BuyerWiseStyleSMV,
    isPermission: "BuyerWiseStyleSMV",
  },

  {
    path: "/reports/pp/production_order_status",
    exact: true,
    name: "Production Order Status",
    component: BuyerWiseOrderStatus,
    isPermission: "BuyerWiseOrderStatus",
  },
  {
    path: "/reports/pp/production_order_track_ho",
    exact: true,
    name: "Buyer Wise Production Report",
    component: ProductionOrderTrackHO,
    isPermission: "ProductionOrderTrackHO",
  },
  {
    path: "/reports/pp/production_summary",
    exact: true,
    name: "Buyer Wise Production Summary",
    component: BuyerWiseProductionSummary,
    isPermission: "BuyerWiseProductionSummary",
  },
  {
    path: "/reports/pp/buyer_season_order_summary",
    exact: true,
    name: "Buyer and Season Wise Order Summary",
    component: BuyerSeasonWiseOrderSummary,
    isPermission: "BuyerSeasonWiseOrderSummary",
  },
  {
    path: "/reports/IE/LinePaperLayout",
    exact: true,
    name: "Line Paper Layout",
    component: LinePaperLayoutReport,
    isPermission: "LinePaperLayoutReport",
  },
  {
    path: "/reports/IE/video-not-uploaded-yet",
    exact: true,
    name: "Video Uploaded Report",
    component: VideoNotUpdatedYet,
    isPermission: "VideoNotUpdatedYet",
  },
  {
    path: "/reports/IE/process-video-summary",
    exact: true,
    name: "Process Video Summary",
    component: ProcessVideoSummary,
    isPermission: "ProcessVideoSummary",
  },
  {
    path: "/reports/IE/LineMachineFlowChart",
    exact: true,
    name: "Line Machine Flow Chart",
    component: LineMachineFlowChart,
    isPermission: "LineMachineFlowChart",
  },
  {
    path: "/reports/IE/FloorWiseMachineFind",
    exact: true,
    name: "Floor Wise Machine Find",
    component: FloorWiseMachineFind,
    isPermission: "FloorWiseMachineFind",
  },
  {
    path: "/reports/IE/style-wise-season-find",
    exact: true,
    name: "Style Wise Season Find",
    component: StyleWiseSeasonFind,
    isPermission: "StyleWiseSeasonFind",
  },
  {
    path: "/reports/IE/running-style-found",
    exact: true,
    name: "Running Style Found",
    component: RunningStyleFound,
    isPermission: "RunningStyleFound",
  },
  {
    path: "/Productionlanning/PricePerMinute",
    exact: true,
    name: "Price Per Minute",
    component: PricePerMinute,
    isPermission: "PricePerMinute",
  },
  {
    path: "/Productionlanning/BWiseFOBCMEntry",
    exact: true,
    name: "Buyer Wise FOB & CM Entry",
    component: BWiseFOBCMEntry,
    isPermission: "BWiseFOBCMEntry",
  },
  {
    path: "/Productionlanning/BWiseFOBCMEntryList",
    exact: true,
    name: "Buyer Wise FOB & CM Entry List",
    component: BWiseFOBCMEntryList,
    isPermission: "BWiseFOBCMEntryList",
  },
  {
    path: "/Productionlanning/BWiseFOBCMEntryUpdate/:Id",
    exact: true,
    name: "Buyer Wise FOB & CM Entry Update",
    component: BWiseFOBCMEntryUpdate,
    isPermission: "BWiseFOBCMEntryUpdate",
  },
  {
    path: "/reports/ie/WeeklyShipmentSchedule",
    exact: true,
    name: "Weekly Shipment Schedule",
    component: WeeklyShipmentScheduleReport,
    isPermission: "WeeklyShipmentScheduleReport",
  },
  {
    path: "/reports/production/PrintingSummary",
    exact: true,
    name: "Printing Summary",
    component: PrintingSummary,
    isPermission: "PrintingSummary",
  },

  {
    path: "/ie/linepaper/edit-line-paperlayout/:Id",
    exact: true,
    name: "Edit Linepaperlayout",
    component: EditOperatorProcessTag,
    isPermission: "EditOperatorProcessTag",
  },

  {
    path: "/reports/ie/WeeklyProjectionSummery",
    exact: true,
    name: "Weekly Projection Summary",
    component: WeeklyProjectionSummary,
    isPermission: "WeeklyProjectionSummary",
  },

  {
    path: "/reports/production/FactoryWiseProjectionSummary",
    exact: true,
    name: "Factorywise Projection Summary",
    component: FactoryWiseProjectionSummary,
    isPermission: "FactoryWiseProjectionSummary",
  },

  {
    path: "/Productionlanning/CompanyWiseLineCapacity",
    exact: true,
    name: "Company Wise Line Capacity",
    component: CompanyWiseLineCapacity,
    isPermission: "CompanyWiseLineCapacity",
  },
  {
    path: "/CuttingRoomManagement/CuttingFabricsRequisitionList",
    exact: true,
    name: "Cutting Fabrics Requisition",
    component: CuttingFebricsRequisitionList,
    isPermission: "CuttingFebricsRequisitionList",
  },
  {
    path: "/CuttingRoomManagement/CuttingFabricsRequisitionCreate",
    exact: true,
    name: "Cutting Fabrics Requisition Create",
    component: CuttingFebricsRequisitionCreate,
    isPermission: "CuttingFebricsRequisitionCreate",
  },
  {
    path: "/LaywiseCutting/LaywiseCuttingCreate",
    exact: true,
    name: "Laywise Cutting Create",
    component: LaywiseCuttingCreate,
    isPermission: "LaywiseCuttingCreate",
  },
  {
    path: "/LaywiseCutting/LaywiseCuttingEdit/:Id",
    exact: true,
    name: "Laywise Cutting Details Input",
    component: LaywiseCuttingEdit,
    isPermission: "LaywiseCuttingEdit",
  },
  {
    path: "/LaywiseCutting/LaywiseCuttingList",
    exact: true,
    name: "Laywise Cutting List",
    component: LaywiseCuttingList,
    isPermission: "LaywiseCuttingList",
  },
  {
    path: "/CuttingRoomManagement/CuttingFebricsRequisitionUpdate/:Id",
    exact: true,
    name: "Cutting Fabrics Requisition Update",
    component: CuttingFebricsRequisitionUpdate,
    isPermission: "CuttingFebricsRequisitionUpdate",
  },
  {
    path: "/CuttingRoomManagement/CuttingFebricsRequisitionApprovalList",
    exact: true,
    name: "Cutting Fabrics Requisition Approval",
    component: CuttingFebricsRequisitionApprovalList,
    isPermission: "CuttingFebricsRequisitionApprovalList",
  },
  {
    path: "/planning-board/PlanningUnitCreate",
    exact: true,
    name: "Planning Unit Create",
    component: PlanningUnitCreate,
    isPermission: "PlanningUnitCreate",
  },
  {
    path: "/planning-board/PlanningUnitEdit/:Id",
    exact: true,
    name: "Planning Unit Edit",
    component: PlanningUnitEdit,
    isPermission: "PlanningUnitEdit",
  },
  {
    path: "/planning-board/PlanningUnitList",
    exact: true,
    name: "Planning Unit List",
    component: PlanningUnitList,
    isPermission: "PlanningUnitList",
  },
  {
    path: "/planning-board/Planningdashboard",
    exact: true,
    name: "Planning Board",
    component: PlanningDashboard,
    isPermission: "PlanningDashboard",
  },
  {
    path: "/CuttingStore/CuttingFebricsIssueCreate",
    exact: true,
    name: "Cutting Febrics Issue Create",
    component: CuttingFebricsIssueCreate,
    isPermission: "CuttingFebricsIssueCreate",
  },
  {
    path: "/CuttingStore/CuttingFebricsIssueList",
    exact: true,
    name: "Cutting Febrics Issue List",
    component: CuttingFebricsIssueList,
    isPermission: "CuttingFebricsIssueList",
  },
  {
    path: "/CuttingStore/CuttingFebricsIssueUpdate/:Id",
    exact: true,
    name: "Cutting Febrics Issue Update",
    component: CuttingFebricsIssueUpdate,
    isPermission: "CuttingFebricsIssueUpdate",
  },
  {
    path: "/planning/create-job",
    exact: true,
    name: "Create Job",
    component: CreatePlanJob,
    isPermission: "CreatePlanJob",
  },
  {
    path: "/planning/edit-job/:Id",
    exact: true,
    name: "Edit Job",
    component: EditPlanJob,
    isPermission: "EditPlanJob",
  },
  {
    path: "/planning/job-list",
    exact: true,
    name: "Job List",
    component: PlanJobList,
    isPermission: "PlanJobList",
  },
  {
    path: "/planning/create-learning-curve",
    exact: true,
    name: "Create Learning Curve",
    component: LearningCurveCreate,
    isPermission: "LearningCurveCreate",
  },
  {
    path: "/planning/edit-learning-curve/:Id",
    exact: true,
    name: "Edit Learning Curve",
    component: LearningCurveEdit,
    isPermission: "LearningCurveEdit",
  },
  {
    path: "/planning/learning-curve-list",
    exact: true,
    name: "Learning Curve List",
    component: LearningCurveList,
    isPermission: "LearningCurveList",
  },

  {
    path: "/planning/create-sewing-entry",
    exact: true,
    name: "Create Sewing Line Entry",
    component: CreateSewingLineEntry,
    isPermission: "CreateSewingLineEntry",
  },
  {
    path: "/planning/edit-sewing-entry/:Id",
    exact: true,
    name: "Edit Sewing Entry",
    component: EditSewingLineEntry,
    isPermission: "EditSewingLineEntry",
  },
  {
    path: "/planning/sewing-entry-list",
    exact: true,
    name: "Sewing Input",
    component: SewingLineList,
    isPermission: "SewingLineList",
  },

  {
    path: "/sewing/sewing-edit",
    exact: true,
    name: "edit Sewing Line",
    component: SewingLineEntry,
    isPermission: "SewingLineEntry",
  },
  {
    path: "/sewing/edit-sewing-entry/:Id",
    exact: true,
    name: "Edit Sewing Entry",
    component: SewingLineEdit,
    isPermission: "SewingLineEdit",
  },
  {
    path: "/sewing/edit-sewing",
    exact: true,
    name: "Sewing list",
    component: SewingLine,
    isPermission: "SewingLine",
  },

  {
    path: "/ppc/production-output-entry",
    exact: true,
    name: "Production Output Entry",
    component: CreateSwingpRroductionOutputEntry,
    isPermission: "CreateSwingpRroductionOutputEntry",
  },
  {
    path: "/ppc/edit-production-output/:Id",
    exact: true,
    name: "Edit Production Output",
    component: EditSwingpRroductionOutputEntry,
    isPermission: "EditSwingpRroductionOutputEntry",
  },
  {
    path: "/ppc/production-output-list",
    exact: true,
    name: "Production Output Entry",
    component: SwingpRroductionOutputEntryList,
    isPermission: "SwingpRroductionOutputEntryList",
  },
  {
    path: "/ppc/closing-&-stock-balance-declaration-entry",
    exact: true,
    name: "Closing & Stock Balance Declaration Entry",
    component: CreateClosingAndStockBalanceDeclaration,
    isPermission: "CreateClosingAndStockBalanceDeclaration",
  },
  {
    path: "/ppc/closing-&-stock-balance-declaration-list",
    exact: true,
    name: "Closing & Stock Balance Declaration",
    component: ClosingAndStockBalanceDeclarationList,
    isPermission: "ClosingAndStockBalanceDeclarationList",
  },
  {
    path: "/ppc/create-leftover-second-goods-declaration",
    exact: true,
    name: "Create Leftover & Second Goods Declaration",
    component: CreateLeftoverSecondGoodsDeclaration,
    isPermission: "CreateLeftoverSecondGoodsDeclaration",
  },
  {
    path: "/ppc/edit-leftover-second-goods-declaration/:Id",
    exact: true,
    name: "Edit Leftover & Second Goods Declaration",
    component: EditLeftoverSecondGoodsDeclaration,
    isPermission: "EditLeftoverSecondGoodsDeclaration",
  },
  {
    path: "/ppc/leftover-second-goods-declaration-list",
    exact: true,
    name: "Leftover & Second Goods Declaration",
    component: LeftoverSecondGoodsDeclarationList,
    isPermission: "LeftoverSecondGoodsDeclarationList",
  },

  {
    path: "/ppc/create-leftover-to-gift-sample-declaration",
    exact: true,
    name: "Create Leftover To Gift Sample Declaration",
    component: CreateLeftoverToGiftSampleDeclaration,
    isPermission: "CreateLeftoverToGiftSampleDeclaration",
  },
  {
    path: "/ppc/edit-leftover-to-gift-sample-declaration/:Id",
    exact: true,
    name: "Edit Leftover To Gift Sample Declaration",
    component: EditLeftoverToGiftSampleDeclaration,
    isPermission: "EditLeftoverToGiftSampleDeclaration",
  },
  {
    path: "/ppc/leftover-to-gift-sample-declaration-list",
    exact: true,
    name: "Leftover To Gift Sample Declaration",
    component: LeftoverToGiftSampleDeclarationList,
    isPermission: "LeftoverToGiftSampleDeclarationList",
  },

  {
    path: "/ProductionPlanning/Cutting-Planning",
    exact: true,
    name: "Cutting Plan",
    component: CreateCuttingPlanningEntry,
    isPermission: "CreateCuttingPlanningEntry",
  },
  {
    path: "/PPC/revise-shipdate",
    exact: true,
    name: "Revise Shipdate",
    component: ReviseShipdate,
    isPermission: "ReviseShipdate",
  },
  {
    path: "/IE/production-data-upload",
    exact: true,
    name: "Production Data Upload",
    component: ProductionDataUpload,
    isPermission: "ProductionDataUpload",
  },

  {
    path: "/headoffice/headoffice-style-list",
    exact: true,
    name: "style List",
    component: MatchStyleList,
    isPermission: "MatchStyleList",
  },
  {
    path: "/planning-board-view/Planningdashboardview",
    exact: true,
    name: "Planning Dashboard View",
    component: PlanningDashboardView,
    isPermission: "PlanningDashboardView",
  },
  {
    path: "/setup/CutBundlePart/cut-bundle-part-list",
    exact: true,
    name: "Cutting Bundle Part List",
    component: CutBundlePartList,
    isPermission: "CutBundlePartList",
  },
  {
    path: "/setup/CutBundlePart/create-cut-bundle-part",
    exact: true,
    name: "Create Cutting Bundle Part",
    component: CreateCutBundlePart,
    isPermission: "CreateCutBundlePart",
  },
  {
    path: "/setup/CutBundlePart/edit-cut-bundle-part/:Id",
    exact: true,
    name: "Edit Cutting Bundle Part",
    component: EditCutBundlePart,
    isPermission: "EditCutBundlePart",
  },
  {
    path: "/BundleStickerIssue/BundleStickerIssueCreate",
    exact: true,
    name: "Cutting Bundle Sticker Requisition Create",
    component: BundleStickerIssueCreate,
    isPermission: "BundleStickerIssueCreate",
  },
  {
    path: "/BundleStickerIssue/BundleStickerIssueEdit/:Id",
    exact: true,
    name: "Cutting Bundle Sticker Requisition Edit",
    component: BundleStickerIssueEdit,
    isPermission: "BundleStickerIssueEdit",
  },
  {
    path: "/BundleStickerIssue/BundleStickerIssueList",
    exact: true,
    name: "Cutting Bundle Sticker Requisition List",
    component: BundleStickerIssueList,
    isPermission: "BundleStickerIssueList",
  },
  {
    path: "/BundleStickerIssue/BundleStickerIssueGenList",
    exact: true,
    name: "Cutting Bundle Sticker Requisition Create List",
    component: BundleStickerIssueGenList,
    isPermission: "BundleStickerIssueGenList",
  },
  {
    path: "/BundleStickerIssue/BundleStickerIssueAppView/:Id",
    exact: true,
    name: "Cutting Bundle Sticker Requisition Approval Detail",
    component: BundleStickerIssueAppView,
    isPermission: "BundleStickerIssueAppView",
  },
  {
    path: "/ppc/ppcproduction_Output_report",
    exact: true,
    name: "PPC Production Output Report",
    component: PPCProductionOutputReport,
    isPermission: "PPCProductionOutputReport",
  },
  {
    path: "/ppc/closing_and_stock_balance_report",
    exact: true,
    name: "Closing & Stock Balance Report",
    component: ClosingAndStockBalanceReport,
    isPermission: "ClosingAndStockBalanceReport",
  },
  {
    path: "/ppc/date_wise_production_Output_report",
    exact: true,
    name: "Daily Line Wise Production Report",
    component: DateWiseProductionOutputReport,
    isPermission: "DateWiseProductionOutputReport",
  },

  {
    path: "/ppc/daily_production_wip_report",
    exact: true,
    name: "Floor Wise Line WIP Report",
    component: DailyProductionWipReport,
    isPermission: "DailyProductionWipReport",
  },
  {
    path: "/ppc/daily_sizewise_received_register_report",
    exact: true,
    name: "Daily Sizewise Received Register",
    component: DailySizewiseReceivedRegister,
    isPermission: "DailySizewiseReceivedRegister",
  },
  {
    path: "/ppc/daily_line_wise_production_status",
    exact: true,
    name: "Daily Line Wise Production Status",
    component: DailyLineWiseProductionStatus,
    isPermission: "DailyLineWiseProductionStatus",
  },
  {
    path: "/ppc/ppcproduction_Report_Track",
    exact: true,
    name: "Production Tracking Report",
    component: PPCProductionReportTrack,
    isPermission: "PPCProductionReportTrack",
  },
  {
    path: "/ppc/previous-shipdate-find",
    exact: true,
    name: "Previous Shipdate Find",
    component: PPCPreviousShipdateFind,
    isPermission: "PPCPreviousShipdateFind",
  },
  {
    path: "/ppc/ppcproduction_data_check",
    exact: true,
    name: "PPC Production Data Check",
    component: PPCProductionDataCheck,
    isPermission: "PPCProductionDataCheck",
  },
  {
    path: "/ppc/shipment-schedule-report",
    exact: true,
    name: "Shipment Schedule Report",
    component: ShipmentScheduleReport,
    isPermission: "ShipmentScheduleReport",
  },
  {
    path: "/ppc/sizewise-order-tracking-summary",
    exact: true,
    name: "SizeWise Order Tracking Summary",
    component: SizewiseOrderTrackingSummary,
    isPermission: "SizewiseOrderTrackingSummary",
  },
  // {
  //   path: "/ppc/daily-shipment-status",
  //   exact: true,
  //   name: "Daily Production Status",
  //   component: DailyProductionStatus,
  //   isPermission: "DailyProductionStatus",
  // },
  //cutting report
  {
    path: "/cutting/CuttingStock",
    exact: true,
    name: "Cutting Stock",
    component: CuttingStock,
    isPermission: "CuttingStock",
  },
  {
    path: "/cutting/ConsignmentCheck",
    exact: true,
    name: "Cutting Consignment Check",
    component: ConsignmentCheck,
    isPermission: "ConsignmentCheck",
  },
  {
    path: "/cutting/job-wise-cutnumber/cutnumber-check",
    exact: true,
    name: "Job Wise Cut Number Check",
    component: JobWiseCutNumberCheck,
    isPermission: "JobWiseCutNumberCheck",
  },
  {
    path: "/cutting/CuttingStock&Issue",
    exact: true,
    name: "Cutting Stock And Issue",
    component: CuttingStockIssue,
    isPermission: "CuttingStockIssue",
  },
  {
    path: "/cutting/CuttingStockReport",
    exact: true,
    name: "Cutting Stock - Fabric Wise",
    component: CuttingStockReport,
    isPermission: "CuttingStockReport",
  },
  {
    path: "/cutting/IssueReport",
    exact: true,
    name: "Cutting Issue Report",
    component: IssueReport,
    isPermission: "IssueReport",
  },
  {
    path: "/cutting/DailyIssueReport",
    exact: true,
    name: "Daily Issue Report",
    component: DailyIssueReport,
    isPermission: "DailyIssueReport",
  },
  {
    path: "/cutting/DailyIssueReportLineWise",
    exact: true,
    name: "Daily Issue Report Line Wise",
    component: DailyIssueReportLineWise,
    isPermission: "DailyIssueReportLineWise",
  },
  {
    path: "/cutting/DailyIssueReportLineWiseM",
    exact: true,
    name: "Daily Issue Report Line Wise-M",
    component: DailyIssueReportLineWiseM,
    isPermission: "DailyIssueReportLineWiseM",
  },
  {
    path: "/cutting/CuttingFloorWiseSummary",
    exact: true,
    name: "Cutting Floor Wise Summary",
    component: FloorWiseSummary,
    isPermission: "FloorWiseSummary",
  },
  {
    path: "/cutting/CuttingBuyerWiseSummary",
    exact: true,
    name: "Cutting Buyer Wise Summary",
    component: BuyerWiseSummary,
    isPermission: "BuyerWiseSummary",
  },
  {
    path: "/cutting/JobWiseSummary",
    exact: true,
    name: "Job Wise Summary",
    component: JobWiseSummary,
    isPermission: "JobWiseSummary",
  },

  {
    path: "/cutting/CuttingStyleWiseSummary",
    exact: true,
    name: "Cutting Style Wise Summary",
    component: StyleWiseSummary,
    isPermission: "StyleWiseSummary",
  },
  {
    path: "/cutting/DailyCuttingReport",
    exact: true,
    name: "Daily Cutting Report",
    component: DailyCuttingReport,
    isPermission: "DailyCuttingReport",
  },
  {
    path: "/cutting/StockSummaryReport",
    exact: true,
    name: "Stock Summary Report",
    component: StockSummaryReport,
    isPermission: "StockSummaryReport",
  },
  {
    path: "/cutting/cutting-wip",
    exact: true,
    name: "Cutting WIP Report",
    component: CuttingWIPReport,
    isPermission: "CuttingWIPReport",
  },
  {
    path: "/reports/planning/linewise-style-allocation",
    exact: true,
    name: "Linewise Style Allocation",
    component: LinewiseStyleAllocation,
    isPermission: "LinewiseStyleAllocation",
  },
  {
    path: "/reports/planning/monthly-avg-line",
    exact: true,
    name: "Monthly Avg Line",
    component: MonthlyAvgLine,
    isPermission: "MonthlyAvgLine",
  },

  {
    path: "/reports/planning/job-wise-production",
    exact: true,
    name: "Job Wise Production",
    component: JobWiseProduction,
    isPermission: "JobWiseProduction",
  },
  {
    path: "/reports/planning/order-vs-plan",
    exact: true,
    name: "Order VS. Plan",
    component: OrderVSPlan,
    isPermission: "OrderVSPlan",
  },
  {
    path: "/reports/planning/stylewise-machine",
    exact: true,
    name: "Stylewise Machine",
    component: StylewiseMachine,
    isPermission: "StylewiseMachine",
  },
  {
    path: "/reports/planning/floor_wise_working_hour_report",
    exact: true,
    name: "FloorWise Working Hour",
    component: FloorWiseWorkingHour,
    isPermission: "FloorWiseWorkingHour",
  },
  {
    path: "/MarkerRatioEntry/MarkerRatioCreate/:Id",
    exact: true,
    name: "Marker Ratio Create",
    component: MarkerRatioCreate,
    isPermission: "MarkerRatioCreate",
  },
  {
    path: "/MarkerRatioEntry/MarkerRatioList",
    exact: true,
    name: "Pending Marker List",
    component: MarkerRatioList,
    isPermission: "MarkerRatioList",
  },
  {
    path: "/MarkerRatioApproval/MarkerRatioView/:Id",
    exact: true,
    name: "Marker Approval Pending List",
    component: MarkerRatioView,
    isPermission: "MarkerRatioView",
  },
  {
    path: "/MarkerRatioApproval/MarkerRatioPendingList",
    exact: true,
    name: "Marker Approval",
    component: MarkerRatioPendingList,
    isPermission: "MarkerRatioPendingList",
  },

  {
    path: "/marker-ratio/requisition-create",
    exact: true,
    name: "Marker Ratio Requistion Create",
    component: MarkerRatioRequisitionCreate,
    isPermission: "MarkerRatioRequisitionCreate",
  },
  {
    path: "/marker-ratio/requisition-edit/:Id",
    exact: true,
    name: "Market Ratio Requistion Edit",
    component: MarkerRatioRequisitionEdit,
    isPermission: "MarkerRatioRequisitionEdit",
  },

  {
    path: "/marker-ratio/requisition-newcut/:Id",
    exact: true,
    name: "Market Ratio Requistion New Cut",
    component: MarkerRatioRequisitionNewCut,
    isPermission: "MarkerRatioRequisitionNewCut",
  },

  {
    path: "/marker-ratio/requisition-list",
    exact: true,
    name: "Marker Ratio Requistion List",
    component: MarkerRatioRequisitionList,
    isPermission: "MarkerRatioRequisitionList",
  },

  {
    path: "/marker-ratio/requisition/approval-list",
    exact: true,
    name: "Marker Ratio Requisition Approval",
    component: MarkerRatioRequisitionApproval,
    isPermission: "MarkerRatioRequisitionApproval",
  },

  {
    path: "/MarkerRatioRequisitionApproval/MarkerRatioRequisitionAppView/:Id",
    exact: true,
    name: "Marker Ratio Requisition Approval View",
    component: MarkerRatioRequisitionAppView,
    isPermission: "MarkerRatioRequisitionAppView",
  },

  {
    path: "/LaywiseCutting/cutting-stock-entry/:Id",
    exact: true,
    name: "Cutting Stock Entry",
    component: CuttingStockEntry,
    isPermission: "CuttingStockEntry",
  },
  {
    path: "/SewingStock/StockTransfer",
    exact: true,
    name: "Sewing Stock Transfer",
    component: SewingStockTransferList,
    isPermission: "SewingStockTransferList",
  },
  {
    path: "/SewingIssue/IssueTransfer",
    exact: true,
    name: "Sewing Issue Transfer",
    component: SewingIssueTransferList,
    isPermission: "SewingIssueTransferList",
  },
  {
    path: "/LaywiseCutting/cutting-stock-entry-list",
    exact: true,
    name: "Laywise Cutting List",
    component: CuttingStockEntryList,
    isPermission: "CuttingStockEntryList",
  },
  {
    path: "/PreviousCutting/previous-cutting-stock-entry",
    exact: true,
    name: "Previous Cutting Stock Entry",
    component: PreviousCuttingStockEntry,
    isPermission: "PreviousCuttingStockEntry",
  },
  {
    path: "/PreviousCutting/previous-cutting-stock-entry-edit/:Id",
    exact: true,
    name: "Previous Cutting Stock Entry Edit",
    component: PreviousCuttingStockEntryEdit,
    isPermission: "PreviousCuttingStockEntryEdit",
  },
  {
    path: "/PreviousCutting/previous-cutting-stock-entry-list",
    exact: true,
    name: "Previous Cutting Stock List",
    component: PreviousCuttingStockEntryList,
    isPermission: "PreviousCuttingStockEntryList",
  },

  {
    path: "/reports/cutting/ProductionCuttingReport",
    exact: true,
    name: "Cutting Report",
    component: ProductionCuttingReport,
    isPermission: "ProductionCuttingReport",
  },
  //Planning report
  {
    path: "/reports/planning/StylePlanningCheck",
    exact: true,
    name: "Style Details Check",
    component: StylePlanningCheck,
    isPermission: "StylePlanningCheck",
  },
  {
    path: "/ProductionPlanning/prod_line_calculation",
    exact: true,
    name: "Line Calculation",
    component: ProdLineCalculation,
    isPermission: "ProdLineCalculation",
  },
  {
    path: "/planning-board-view/planning-board-buyerwise",
    exact: true,
    name: "Planning Board View Buyerwise",
    component: PlanningDashboardViewBuyerWise,
    isPermission: "PlanningDashboardViewBuyerWise",
  },
  // Finishing Route
  {
    path: "/AssortData/AssortDataList",
    exact: true,
    name: "Assort Data List",
    component: AssortDataList,
    isPermission: "AssortDataList",
  },
  {
    path: "/AssortData/AssortDataCreate",
    exact: true,
    name: "Assort Data Create",
    component: AssortDataCreate,
    isPermission: "AssortDataCreate",
  },
  {
    path: "/AssortData/AssortDataEdit/:Id",
    exact: true,
    name: "Assort Data Edit",
    component: AssortDataEdit,
    isPermission: "AssortDataEdit",
  },
  {
    path: "/assort-non-ratio/non-ratio-list",
    exact: true,
    name: "Assort Non Ratio Entry",
    component: AssortNonRatioList,
    isPermission: "AssortNonRatioList",
  },
  {
    path: "/assort-non-ratio/non-ratio-create",
    exact: true,
    name: "Assort Non Ratio Create",
    component: AssortNonRatioCreate,
    isPermission: "AssortNonRatioCreate",
  },
  {
    path: "/assort-non-ratio/non-ratio-edit/:Id",
    exact: true,
    name: "Assort Non Ratio Edit",
    component: AssortNonRatioEdit,
    isPermission: "AssortNonRatioEdit",
  },
  {
    path: "/Packing/PackingList",
    exact: true,
    name: "Solid Packing List",
    component: PackingList,
    isPermission: "PackingList",
  },
  {
    path: "/Packing/PackingCreate",
    exact: true,
    name: "Solid Packing Create",
    component: PackingCreate,
    isPermission: "PackingCreate",
  },
  {
    path: "/Packing/PackingEdit/:Id",
    exact: true,
    name: "Solid Packing Edit",
    component: PackingEdit,
    isPermission: "PackingEdit",
  },
  {
    path: "/Finishing/SendFinishedgoodsEdit/:Id",
    exact: true,
    name: "Send Finished Goods Edit",
    component: SendFinishedgoodsEdit,
    isPermission: "SendFinishedgoodsEdit",
  },
  {
    path: "/Finishing/SendFinishedgoodsList",
    exact: true,
    name: "Send Finished Goods List",
    component: SendFinishedgoodsList,
    isPermission: "SendFinishedgoodsList",
  },
  {
    path: "/Finishing/SendFinishedgoodsListPackWise",
    exact: true,
    name: "Manual Send Finished Goods List",
    component: SendFinishedgoodsListPackWise,
    isPermission: "SendFinishedgoodsListPackWise",
  },
  {
    path: "/Finishing/WHStockReceivedListPackWise",
    exact: true,
    name: "Manual Warehouse Stock Received List",
    component: WHStockReceivedListPackWise,
    isPermission: "WHStockReceivedListPackWise",
  },
  {
    path: "/Finishing/SendFinishedgoodsCreate",
    exact: true,
    name: "Send Finished Goods Create",
    component: SendFinishedgoodsCreate,
    isPermission: "SendFinishedgoodsCreate",
  },
  {
    path: "/Finishing/send-finished-goods-scan-create",
    exact: true,
    name: "Send Finished Goods Scan Create",
    component: SendFinishedGoodsScanCreate,
    isPermission: "SendFinishedGoodsScanCreate",
  },
  {
    path: "/Finishing/carton-back-process",
    exact: true,
    name: "Carton Back Process",
    component: CartonBackProcessList,
    isPermission: "CartonBackProcessList",
  },

  {
    path: "/Finishing/fg-line-management",
    exact: true,
    name: "FG Line Management",
    component: LineManagementCreate,
    isPermission: "LineManagementCreate",
  },
  {
    path: "/Finishing/fg-line-transfer",
    exact: true,
    name: "Warehouse Line Transfer",
    component: WarehouseLineTransfer,
    isPermission: "WarehouseLineTransfer",
  },

  {
    path: "/Finishing/line-management-create-manual",
    exact: true,
    name: "Line Management-M",
    component: LineManagementCreate_M,
    isPermission: "LineManagementCreate_M",
  },
  {
    path: `/Finishing/edit-line-management-manual/:companyid/:fglineid`,
    // path: `/Finishing/edit-line-management-manual/:companyid/:buyerId/:seasonId/:styleName/:color`,
    exact: true,
    name: "Edit Line Management Manual",
    component: EditLineManagement_Manual,
    isPermission: "EditLineManagement_Manual",
  },
  {
    path: "/Finishing/line-management-manual_list",
    exact: true,
    name: "Line Management Manual",
    component: LineManagementManualList,
    isPermission: "LineManagementManualList",
  },

  {
    path: "/WarehouseStockReceived/WarehouseStockreceivedEdit/:Id",
    exact: true,
    name: "Warehouse Stock Received Edit",
    component: WarehouseStockreceivedEdit,
    isPermission: "WarehouseStockreceivedEdit",
  },
  {
    path: "/WarehouseStockReceived/WarehouseStockreceivedList",
    exact: true,
    name: "Warehouse Stock Received List",
    component: WarehouseStockreceivedList,
    isPermission: "WarehouseStockreceivedList",
  },
  {
    path: "/WarehouseStockReceived/WarehouseStockreceivedCreate",
    exact: true,
    name: "Warehouse Stock Received",
    component: WarehouseStockreceivedCreate,
    isPermission: "WarehouseStockreceivedCreate",
  },
  {
    path: "/WarehouseStockReceived/WarehouseStockreceivedScanCreate",
    exact: true,
    name: "Warehouse Stock Received Scan",
    component: WarehouseStockreceivedScanCreate,
    isPermission: "WarehouseStockreceivedScanCreate",
  },
  {
    path: "/inspection/inspection-create/:Id",
    exact: true,
    name: "Inspection Create",
    component: InspectionCreate,
    isPermission: "InspectionCreate",
  },
  {
    path: "/inspection/inspection-list",
    exact: true,
    name: "Inspection List",
    component: InspectionList,
    isPermission: "InspectionList",
  },
  {
    path: "/inspection-offer/inspection-offer-list",
    exact: true,
    name: "Inspection Offer",
    component: InspectionOfferList,
    isPermission: "InspectionOfferList",
  },
  {
    path: "/inspection-offer/inspection-offer-create",
    exact: true,
    name: "Create Inspection Offer",
    component: InspectionOfferCreate,
    isPermission: "InspectionOfferCreate",
  },
  {
    path: "/inspection-offer/inspection-offer-edit/:Id",
    exact: true,
    name: "Edit Inspection Offer",
    component: InspectionOfferEdit,
    isPermission: "InspectionOfferEdit",
  },

  {
    path: "/recheck/recheck-list",
    exact: true,
    name: "Recheck List",
    component: RecheckList,
    isPermission: "RecheckList",
  },
  {
    path: "/recheck/recheck-create",
    exact: true,
    name: "Create Recheck",
    component: RecheckCreate,
    isPermission: "RecheckCreate",
  },
  {
    path: "/recheck/recheck-edit/:Id",
    exact: true,
    name: "Edit Recheck",
    component: RecheckEdit,
    isPermission: "RecheckEdit",
  },
  {
    path: "/challan/challan-approval-list",
    exact: true,
    name: "Challan Approval",
    component: ChallanApprovalList,
    isPermission: "ChallanApprovalList",
  },
  {
    path: "/challan/challan-list",
    exact: true,
    name: "Challan Entry List",
    component: ChallanEntryList,
    isPermission: "ChallanEntryList",
  },
  {
    path: "/challan/challan-create",
    exact: true,
    name: "Create Challan",
    component: ChallanEntryCreate,
    isPermission: "ChallanEntryCreate",
  },
  {
    path: "/challan/challan-edit/:Id",
    exact: true,
    name: "Edit Challan",
    component: ChallanEntryEdit,
    isPermission: "ChallanEntryEdit",
  },
  {
    path: "/challan/manual-challan-list",
    exact: true,
    name: "Manual Challan Entry List",
    component: ManualChallanEntryList,
    isPermission: "ManualChallanEntryList",
  },
  {
    path: "/challan/manual-challan-create",
    exact: true,
    name: "Manual Challan Create",
    component: ManualChallanEntryCreate,
    isPermission: "ManualChallanEntryCreate",
  },
  {
    path: "/challan/manual-challan-edit/:Id",
    exact: true,
    name: "Manual Challan Edit",
    component: ManualChallanEntryEdit,
    isPermission: "ManualChallanEntryEdit",
  },
  {
    path: "/poly/poly-list",
    exact: true,
    name: "poly entry",
    component: PloyEntryList,
    isPermission: "PloyEntryList",
  },
  {
    path: "/poly/ploy-create",
    exact: true,
    name: "Poly Create",
    component: CreatePolyEntry,
    isPermission: "CreatePolyEntry",
  },
  {
    path: "/poly/poly-edit/:Id",
    exact: true,
    name: "Edit poly",
    component: EditPolyEntry,
    isPermission: "EditPolyEntry",
  },
  {
    path: "/full-poly/poly-completion-list",
    exact: true,
    name: "Full Poly Completion",
    component: FullPolyCompletionList,
    isPermission: "FullPolyCompletionList",
  },
  {
    path: "/full-poly/poly-completion-create",
    exact: true,
    name: "Full Poly Completion Create",
    component: CreateFullPolyCompletion,
    isPermission: "CreateFullPolyCompletion",
  },
  {
    path: "/full-poly/poly-completion-edit/:Id",
    exact: true,
    name: "Edit Full Poly Completion",
    component: EditFullPolyCompletion,
    isPermission: "EditFullPolyCompletion",
  },
  {
    path: "/packing/packing-list",
    exact: true,
    name: "Packing List",
    component: PackingEntryList,
    isPermission: "PackingEntryList",
  },
  {
    path: "/packing/packing-create",
    exact: true,
    name: "Packing Create",
    component: CreatePackingEntry,
    isPermission: "CreatePackingEntry",
  },
  {
    path: "/packing/packing-edit/:Id",
    exact: true,
    name: "Edit Packing",
    component: EditPackingEntry,
    isPermission: "EditPackingEntry",
  },
  {
    path: "/finishing/setup/custom-information/information-list",
    exact: true,
    name: "Custom Information",
    component: CustomInformationList,
    isPermission: "CustomInformationList",
  },

  {
    path: "/finishing/setup/custom-information/information-create",
    exact: true,
    name: "Create Custom Information",
    component: CreateCustomInformation,
    isPermission: "CreateCustomInformation",
  },

  {
    path: "/finishing/setup/custom-information/information-edit/:Id",
    exact: true,
    name: "Edit Custom Information",
    component: EditCustomInformation,
    isPermission: "EditCustomInformation",
  },

  {
    path: "/setup/buyer-con-proj/buyer-con-proj-list",
    exact: true,
    name: "Buyer Confirm/Projection List",
    component: BuyerConProjList,
    isPermission: "BuyerConProjList",
  },
  {
    path: "/setup/buyer-con-proj/create-buyer-con-proj",
    exact: true,
    name: "Create Buyer Con. Proj.",
    component: CreateBuyerConProj,
    isPermission: "CreateBuyerConProj",
  },
  {
    path: "/setup/buyer-con-proj/edit-buyer-con-proj/:Id",
    exact: true,
    name: "Edit Buyer Con. Proj.",
    component: EditBuyerConProj,
    isPermission: "EditBuyerConProj",
  },
  {
    path: "/finishing/setup/depot/depot-create",
    exact: true,
    name: "Create Depot",
    component: DepotCreate,
    isPermission: "DepotCreate",
  },
  {
    path: "/finishing/setup/depot/depot-edit/:Id",
    exact: true,
    name: "Edit Depot",
    component: DepotEdit,
    isPermission: "DepotEdit",
  },
  {
    path: "/finishing/setup/depot/depot-list",
    exact: true,
    name: "Depot List",
    component: DepotList,
    isPermission: "DepotList",
  },
  {
    path: "/finishing/setup/cnf/cnf-create",
    exact: true,
    name: "Create CNF",
    component: CnfCreate,
    isPermission: "CnfCreate",
  },
  {
    path: "/finishing/setup/cnf/cnf-edit/:Id",
    exact: true,
    name: "Edit CNF",
    component: CnfEdit,
    isPermission: "CnfEdit",
  },
  {
    path: "/finishing/setup/cnf/cnf-list",
    exact: true,
    name: "CNF List",
    component: CnfList,
    isPermission: "CnfList",
  },
  {
    path: "/finishing/setup/forwarder/forwarder-create",
    exact: true,
    name: "Create Forwarder",
    component: ForwarderCreate,
    isPermission: "ForwarderCreate",
  },
  {
    path: "/finishing/setup/forwarder/forwarder-edit/:Id",
    exact: true,
    name: "Edit Forwarder",
    component: ForwarderEdit,
    isPermission: "ForwarderEdit",
  },
  {
    path: "/finishing/setup/forwarder/forwarder-list",
    exact: true,
    name: "Forwarder List",
    component: ForwarderList,
    isPermission: "ForwarderList",
  },
  {
    path: "/finishing/setup/transport/transport-company-create",
    exact: true,
    name: "Create Transport Company",
    component: TransportCompanyCreate,
    isPermission: "TransportCompanyCreate",
  },
  {
    path: "/finishing/setup/transport/transport-company-edit/:Id",
    exact: true,
    name: "Edit Transport Company",
    component: TransportCompanyEdit,
    isPermission: "TransportCompanyEdit",
  },
  {
    path: "/finishing/setup/transport/transport-company-list",
    exact: true,
    name: "Transport Company List",
    component: TransportCompanyList,
    isPermission: "TransportCompanyList",
  },
  {
    path: "/finishing/setup/transport/transport-company-license-create",
    exact: true,
    name: "Create Transport Company License",
    component: TransportLicenseCreate,
    isPermission: "TransportLicenseCreate",
  },
  {
    path: "/finishing/setup/transport/transport-company-license-edit/:Id",
    exact: true,
    name: "Edit Transport Company License",
    component: TransportLicenseEdit,
    isPermission: "TransportLicenseEdit",
  },
  {
    path: "/finishing/setup/transport/transport-company-license-list",
    exact: true,
    name: "Transport Company License List",
    component: TransportLicenseList,
    isPermission: "TransportLicenseList",
  },
  {
    path: "/finishing/setup/transport/transport-company-cover-van-create",
    exact: true,
    name: "Create Transport Company Cover Van",
    component: TransportCoverVanCreate,
    isPermission: "TransportCoverVanCreate",
  },
  {
    path: "/finishing/setup/transport/transport-company-cover-van-edit/:Id",
    exact: true,
    name: "Edit Transport Company Cover Van",
    component: TransportCoverVanEdit,
    isPermission: "TransportCoverVanEdit",
  },
  {
    path: "/finishing/setup/transport/transport-company-cover-van-list",
    exact: true,
    name: "Transport Company Cover Van List",
    component: TransportCoverVanList,
    isPermission: "TransportCoverVanList",
  },
  {
    path: "/finishing/setup/transport/cover-van-driver-create",
    exact: true,
    name: "Create Transport Company Cover Van Driver",
    component: TransportDriverCreate,
    isPermission: "TransportDriverCreate",
  },
  {
    path: "/finishing/setup/transport/cover-van-driver-edit/:Id",
    exact: true,
    name: "Edit Transport Company Cover Van Driver",
    component: TransportDriverEdit,
    isPermission: "TransportDriverEdit",
  },
  {
    path: "/finishing/setup/transport/cover-van-driver-list",
    exact: true,
    name: "Transport Company Cover Van Driver List",
    component: TransportDriverList,
    isPermission: "TransportDriverList",
  },
  {
    path: "/planningboard/planning-board-rearrange",
    exact: true,
    name: "Plan Board Rearrange",
    component: PlanBoardRearrange,
    isPermission: "PlanBoardRearrange",
  },
  {
    path: "/finishing/poly-details-report",
    exact: true,
    name: "Poly Details Report",
    component: PolyDetailsReport,
    isPermission: "PolyDetailsReport",
  },
  {
    path: "/finishing/floor-wise-poly-carton-report",
    exact: true,
    name: "Floor Wise Poly Carton Summary",
    component: FloorWisePolyCartonReport,
    isPermission: "FloorWisePolyCartonReport",
  },
  {
    path: "/finishing/po-wise-poly-report",
    exact: true,
    name: "Po Wise Poly Report",
    component: PoWisePolyReport,
    isPermission: "PoWisePolyReport",
  },
  {
    path: "/finishing/poly-summary-report",
    exact: true,
    name: "Poly Summary Report",
    component: PolySummaryReport,
    isPermission: "PolySummaryReport",
  },
  {
    path: "/finishing/poly-packing-summary-report",
    exact: true,
    name: "Poly Packing Summary Report",
    component: PolyPackingSummary,
    isPermission: "PolyPackingSummary",
  },
  {
    path: "/finishing/packing-summary-report",
    exact: true,
    name: "Packing Summary Report",
    component: PackingSummary,
    isPermission: "PackingSummary",
  },
  {
    path: "/finishing/packing-report",
    exact: true,
    name: "Packing Report",
    component: PackingReport,
    isPermission: "PackingReport",
  },
  {
    path: "/finishing/packing-sticker-scan-check",
    exact: true,
    name: "Packing Sticker Scan Check",
    component: StickerScanCheck,
    isPermission: "StickerScanCheck",
  },
  {
    path: "/finishing/date-wise-poly-details-report",
    exact: true,
    name: "Date Wise Poly Details Report",
    component: DateWisePolyDetailsReport,
    isPermission: "DateWisePolyDetailsReport",
  },
  {
    path: "/finishing/shipment-details-report",
    exact: true,
    name: "Shipment Details Report",
    component: ShipmentDetailsReport,
    isPermission: "ShipmentDetailsReport",
  },
  {
    path: "/finishing/date-wise-challan-report",
    exact: true,
    name: "Date Wise Challan Report",
    component: DateWiseChallanReport,
    isPermission: "DateWiseChallanReport",
  },
  {
    path: "/finishing/Warehouse-line-print-report",
    exact: true,
    name: "Warehouse Line Print",
    component: WareHouseLinePrintReport,
    isPermission: "WareHouseLinePrintReport",
  },
  {
    path: "/finishing/Warehouse-line-summary-report",
    exact: true,
    name: "Warehouse Line Summary",
    component: WarehouseLineSummary,
    isPermission: "WarehouseLineSummary",
  },
  {
    path: "/finishing/challan-track-report",
    exact: true,
    name: "Challan Track Report",
    component: ChallanTrackReport,
    isPermission: "ChallanTrackReport",
  },
  {
    path: "/finishing/shipment-details-manual-report",
    exact: true,
    name: "Shipment Details Manual Report",
    component: ShipmentDetailsManualReport,
    isPermission: "ShipmentDetailsManualReport",
  },
  {
    path: "/finishing/custom-sample-report",
    exact: true,
    name: "Custom Sample Report",
    component: SOSLCustomSampleReport,
    isPermission: "SOSLCustomSampleReport",
  },
  {
    path: "/finishing/shipment-report-by-date",
    exact: true,
    name: "Shipment Report By Date",
    component: ShipmentByDateReport,
    isPermission: "ShipmentByDateReport",
  },

  {
    path: "/finishing/shipment-viber-report",
    exact: true,
    name: "Shipment Viber Report",
    component: ShipmentViberReport,
    isPermission: "ShipmentViberReport",
  },

  {
    path: "/finishing/date-wise-efficiency-report",
    exact: true,
    name: "Date Wise Poly Efficiency Report",
    component: DateWisePolyEfficiencyReport,
    isPermission: "DateWisePolyEfficiencyReport",
  },
  {
    path: "/finishing/send-finish-goods-report",
    exact: true,
    name: "Send Finish Goods Report",
    component: SendFinishGoodsReport,
    isPermission: "SendFinishGoodsReport",
  },
  {
    path: "/finishing/po-transfer-report",
    exact: true,
    name: "Po Transfer Report",
    component: PoTransferReport,
    isPermission: "PoTransferReport",
  },
  {
    path: "/finishing/real-po-convert-report",
    exact: true,
    name: "Real Po Convert Report",
    component: RealPoConvertReport,
    isPermission: "RealPoConvertReport",
  },
  {
    path: "/finishing/warehouse-stock-received-report",
    exact: true,
    name: "Warehouse Stock Received Report",
    component: WarehouseStockReceivedReport,
    isPermission: "WarehouseStockReceivedReport",
  },
  {
    path: "/finishing/wh-stock-received-summary-report",
    exact: true,
    name: "Date Wise Warehouse Stock Received",
    component: WHStockReceivedSummaryRpt,
    isPermission: "WHStockReceivedSummaryRpt",
  },
  {
    path: "/finishing/date-wise-poly-hourly-report",
    exact: true,
    name: "Date Wise Poly Hourly Report",
    component: DateWisePolyHourlyReport,
    isPermission: "DateWisePolyHourlyReport",
  },
  {
    path: "/finishing/po-transfer",
    exact: true,
    name: "po transfer",
    component: PoTransfer,
    isPermission: "PoTransfer",
  },
  {
    path: "/finishing/po-transfer-order-create",
    exact: true,
    name: "po transfer order create",
    component: PoTransferOrderCreate,
    isPermission: "PoTransferOrderCreate",
  },
  {
    path: "/finishing/warehouse-season-transfer",
    exact: true,
    name: "warehouse season transfer",
    component: WHSeasonTransferCreate,
    isPermission: "WHSeasonTransferCreate",
  },
  {
    path: "/finishing/inspection-offer-report",
    exact: true,
    name: "Inspection Offer",
    component: InspectionOffer,
    isPermission: "InspectionOffer",
  },
  {
    path: "/finishing/warehouse-stock-balance-report",
    exact: true,
    name: "Warehouse Stock Balance",
    component: WarehouseStockBalance,
    isPermission: "WarehouseStockBalance",
  },
  {
    path: "/finishing/warehouse-line-capacity/capacity-report",
    exact: true,
    name: "Warehouse Line Capacity Report",
    component: WarehouseLineCapacityReport,
    isPermission: "WarehouseLineCapacityReport",
  },
  {
    path: "/finishing/musok-challan-report",
    exact: true,
    name: "Musok Challan",
    component: MusokChallan,
    isPermission: "MusokChallan",
  },
  {
    path: "/finishing/musok-challan-6-2",
    exact: true,
    name: "Musok Challan 6-2",
    component: Musok62,
    isPermission: "Musok62",
  },

  {
    path: "/finishing/gps-tracker-report",
    exact: true,
    name: "GPS Tracker Report",
    component: GPSTrackerReport,
    isPermission: "GPSTrackerReport",
  },
  {
    path: "/finishing/cargo-dispatch-alter-report",
    exact: true,
    name: "Cargo Dispatch Alter Report",
    component: CargoDispatchAlterReport,
    isPermission: "CargoDispatchAlterReport",
  },
  {
    path: "/finishing/combined-packing-list-report",
    exact: true,
    name: "Combined Packing List Report",
    component: CombinedPackingList,
    isPermission: "CombinedPackingList",
  },
  /********************************************/
  /********************************************/
  /****************Store Start*****************/
  /********************************************/
  /********************************************/
  /*{
    path: "/store/setup/measurementunit/measurementunit-create",
    exact: true,
    name: "Create Measurement Unit",
    component: MeasurementUnitCreate,
    isPermission: "MeasurementUnitCreate",
  },
  {
    path: "/store/setup/measurementunit/measurementunit-edit/:Id",
    exact: true,
    name: "Edit Measurement Unit",
    component: MeasurementUnitEdit,
    isPermission: "MeasurementUnitEdit",
  },
  {
    path: "/store/setup/measurementunit/measurementunit-list",
    exact: true,
    name: "Measurement Unit List",
    component: MeasurementUnitList,
    isPermission: "MeasurementUnitList",
  },
  {
    path: "/store/setup/brand/brand-create",
    exact: true,
    name: "Create Brand",
    component: BrandCreate,
    isPermission: "BrandCreate",
  },
  {
    path: "/store/setup/brand/brand-edit/:Id",
    exact: true,
    name: "Edit Brand",
    component: BrandEdit,
    isPermission: "BrandEdit",
  },
  {
    path: "/store/setup/brand/brand-list",
    exact: true,
    name: "Brand List",
    component: BrandList,
    isPermission: "BrandList",
  },
  {
    path: "/store/setup/transporttype/transporttype-create",
    exact: true,
    name: "Create Transport Type",
    component: TransportTypeCreate,
    isPermission: "TransportTypeCreate",
  },
  {
    path: "/store/setup/transporttype/transporttype-edit/:Id",
    exact: true,
    name: "Edit Transport Type",
    component: TransportTypeEdit,
    isPermission: "TransportTypeEdit",
  },
  {
    path: "/store/setup/transporttype/transporttype-list",
    exact: true,
    name: "Transport Type List",
    component: TransportTypeList,
    isPermission: "TransportTypeList",
  },
  {
    path: "/store/setup/washtype/washtype-create",
    exact: true,
    name: "Create Wash Type",
    component: WashTypeCreate,
    isPermission: "WashTypeCreate",
  },
  {
    path: "/store/setup/washtype/washtype-edit/:Id",
    exact: true,
    name: "Edit Wash Type",
    component: WashTypeEdit,
    isPermission: "WashTypeEdit",
  },
  {
    path: "/store/setup/washtype/washtype-list",
    exact: true,
    name: "Wash Type List",
    component: WashTypeList,
    isPermission: "WashTypeList",
  },
  {
    path: "/store/setup/supplier/supplier-create",
    exact: true,
    name: "Create Supplier",
    component: SupplierCreate,
    isPermission: "SupplierCreate",
  },
  {
    path: "/store/setup/supplier/supplier-edit/:Id",
    exact: true,
    name: "Edit Supplier",
    component: SupplierEdit,
    isPermission: "SupplierEdit",
  },
  {
    path: "/store/setup/supplier/supplier-list",
    exact: true,
    name: "Supplier List",
    component: SupplierList,
    isPermission: "SupplierList",
  },
  {
    path: "/store/setup/storetype/storetype-create",
    exact: true,
    name: "Create StoreType",
    component: StoreTypeCreate,
    isPermission: "StoreTypeCreate",
  },
  {
    path: "/store/setup/storetype/storetype-edit/:Id",
    exact: true,
    name: "Edit StoreType",
    component: StoreTypeEdit,
    isPermission: "StoreTypeEdit",
  },
  {
    path: "/store/setup/storetype/storetype-list",
    exact: true,
    name: "StoreType List",
    component: StoreTypeList,
    isPermission: "StoreTypeList",
  },
  {
    path: "/store/setup/store/store-create",
    exact: true,
    name: "Create Store",
    component: StoreCreate,
    isPermission: "StoreCreate",
  },
  {
    path: "/store/setup/store/store-edit/:Id",
    exact: true,
    name: "Edit Store",
    component: StoreEdit,
    isPermission: "StoreEdit",
  },
  {
    path: "/store/setup/store/store-list",
    exact: true,
    name: "Store List",
    component: StoreMainList,
    isPermission: "StoreMainList",
  },

  {
    path: "/store/setup/itemgroup/itemgroup-create",
    exact: true,
    name: "Create Item Group",
    component: ItemGroupCreate,
    isPermission: "ItemGroupCreate",
  },
  {
    path: "/store/setup/itemgroup/itemgroup-edit/:Id",
    exact: true,
    name: "Edit Item Group",
    component: ItemGroupEdit,
    isPermission: "ItemGroupEdit",
  },
  {
    path: "/store/setup/itemgroup/itemgroup-list",
    exact: true,
    name: "Item Group List",
    component: ItemGroupList,
    isPermission: "ItemGroupList",
  },

  {
    path: "/store/setup/itemcategory/itemcategory-create",
    exact: true,
    name: "Create Item Category",
    component: ItemCategoryCreate,
    isPermission: "ItemCategoryCreate",
  },
  {
    path: "/store/setup/itemcategory/itemcategory-edit/:Id",
    exact: true,
    name: "Edit Item Category",
    component: ItemCategoryEdit,
    isPermission: "ItemCategoryEdit",
  },
  {
    path: "/store/setup/itemcategory/itemcategory-list",
    exact: true,
    name: "Item Category List",
    component: ItemCategoryList,
    isPermission: "ItemCategoryList",
  },

  {
    path: "/store/setup/item/item-create",
    exact: true,
    name: "Create Item",
    component: ItemCreate,
    isPermission: "ItemCreate",
  },
  {
    path: "/store/setup/item/item-edit/:Id",
    exact: true,
    name: "Edit Item",
    component: ItemEdit,
    isPermission: "ItemEdit",
  },
  {
    path: "/store/setup/item/item-list",
    exact: true,
    name: "Item List",
    component: ItemMainList,
    isPermission: "ItemMainList",
  },

  {
    path: "/store/setup/color/color-create",
    exact: true,
    name: "Create Item Color",
    component: ItemColorCreate,
    isPermission: "ItemColorCreate",
  },
  {
    path: "/store/setup/color/color-edit/:Id",
    exact: true,
    name: "Edit Item Color",
    component: ItemColorEdit,
    isPermission: "ItemColorEdit",
  },
  {
    path: "/store/setup/color/color-list",
    exact: true,
    name: "Item  Color List",
    component: ItemColorList,
    isPermission: "ItemColorList",
  },

  {
    path: "/store/requirement-sheet/requirement-sheet-create",
    exact: true,
    name: "Create Requirement Sheet",
    component: RequirementSheetCreate,
    isPermission: "RequirementSheetCreate",
  },
  {
    path: "/store/requirement-sheet/requirement-sheet-edit/:Id",
    exact: true,
    name: "Edit Requirement Sheet",
    component: RequirementSheetEdit,
    isPermission: "RequirementSheetEdit",
  },
  {
    path: "/store/requirement-sheet/requirement-sheet-list",
    exact: true,
    name: "Requirement Sheet List",
    component: RequirementSheetList,
    isPermission: "RequirementSheetList",
  },

  {
    path: "/store/pp-meeting-status/meeting-status-create",
    exact: true,
    name: "Create PP Meeting Status",
    component: PPMeetingStatusCreate,
    isPermission: "PPMeetingStatusCreate",
  },
  {
    path: "/store/pp-meeting-status/meeting-status-edit/:Id",
    exact: true,
    name: "Edit PP Meeting Status",
    component: PPMeetingStatusEdit,
    isPermission: "PPMeetingStatusEdit",
  },
  {
    path: "/store/pp-meeting-status/meeting-status-list",
    exact: true,
    name: "PP Meeting Status List",
    component: PPMeetingStatusList,
    isPermission: "PPMeetingStatusList",
  },

  {
    path: "/factory-merchandising/prouction/merchant-sample-requisition-create",
    exact: true,
    name: "Create Merchant Sample Requisition",
    component: MerchantSampleRequisitionCreate,
    isPermission: "MerchantSampleRequisitionCreate",
  },
  {
    path: "/factory-merchandising/prouction/merchant-sample-requisition-edit/:Id",
    exact: true,
    name: "Edit Merchant Sample Requisition",
    component: MerchantSampleRequisitionEdit,
    isPermission: "MerchantSampleRequisitionEdit",
  },
  {
    path: "/factory-merchandising/prouction/merchant-sample-requisition-view/:Id/:IsApproved",
    exact: true,
    name: "View Merchant Sample Requisition",
    component: MerchantSampleRequisitionView,
    isPermission: "MerchantSampleRequisitionView",
  },
  {
    path: "/factory-merchandising/prouction/merchant-sample-requisition-list",
    exact: true,
    name: "Merchant Sample Requisition List",
    component: MerchantSampleRequisitionList,
    isPermission: "MerchantSampleRequisitionList",
  },
  {
    path: "/factory-merchandising/prouction/merchant-sample-requisition-approval",
    exact: true,
    name: "Merchant Sample Requisition Approval",
    component: MerchantSampleRequisitionApproval,
    isPermission: "MerchantSampleRequisitionApproval",
  },

  {
    path: "/store/requirement-sheet-list",
    exact: true,
    name: "Requirement Sheet List Report",
    component: RequirementSheetRpt,
    isPermission: "RequirementSheetRpt",
  },
  {
    path: "/store/goods-received-report",
    exact: true,
    name: "Goods Received Report",
    component: GoodsReceivedReport,
    isPermission: "GoodsReceivedReport",
  },
  {
    path: "/store/requision-list-report",
    exact: true,
    name: "Requision List Report",
    component: RequisionListReport,
    isPermission: "RequisionListReport",
  },
  {
    path: "/store/merchant-material-status",
    exact: true,
    name: "Material Tracking Status",
    component: MrcntMaterialStatus,
    isPermission: "MrcntMaterialStatus",
  },
  {
    path: "/store/requirement-sheet-details",
    exact: true,
    name: "Requirement Sheet Number Wise Details Report",
    component: RequirementSheetDetailRpt,
    isPermission: "RequirementSheetDetailRpt",
  },
  {
    path: "/store/grn-report",
    exact: true,
    name: "GRN Report",
    component: GrnReport,
    isPermission: "GrnReport",
  },

  {
    path: "/fg/itemcheck-report",
    exact: true,
    name: "FG Item Position Check",
    component: WarehouseItemCheck,
    isPermission: "WarehouseItemCheck",
  },

  {
    path: "/store/stock-balance",
    exact: true,
    name: "Store Balance",
    component: StoreStockBalance,
    isPermission: "StoreStockBalance",
  },

  {
    path: "/store/stock-balance-with-order",
    exact: true,
    name: "Store Balance With Order",
    component: CheckBalanceWithOrder,
    isPermission: "CheckBalanceWithOrder",
  },

  {
    path: "/store/grn/grn-create/:Invoice",
    // :Id/:BuyerId/:BuyerName/:SeasonId/:SeasonName/:StyleId/:StyleName/

    exact: true,
    name: "Create GRN",
    component: GrnCreate,
    isPermission: "GrnCreate",
  },
  {
    path: "/store/grn/Grn-entry",
    exact: true,
    name: "Create GRN",
    component: GrnEdit,
    isPermission: "GrnEdit",
  },
  {
    path: "/store/grn/grn-list",
    exact: true,
    name: "GRN List",
    component: GrnList,
    isPermission: "GrnList",
  },
  {
    path: "/store/grn-issue/issue-edit/:Id",
    exact: true,
    name: "Fabric Issue Edit",
    component: GrnIssueCreate,
    isPermission: "GrnIssueCreate",
  },
  {
    path: "/store/grn-issue/issue/:Id",
    exact: true,
    name: " Fabric Issue",
    component: GrnIssueEdit,
    isPermission: "GrnIssueEdit",
  },
  {
    path: "/store/grn-issue/issue-list",
    exact: true,
    name: "Grn Issue List",
    component: GrnIssueList,
    isPermission: "GrnIssueList",
  },

  {
    path: "/store/fabric/fabric-transfer",
    exact: true,
    name: "Fabric Transfer",
    component: FabricStockTransferCreate,
    isPermission: "FabricStockTransferCreate",
  },
  {
    path: "/store/fabric/transfer-edit/:Id",
    exact: true,
    name: " Fabric Transfer Edit",
    component: FabricStockTransferEdit,
    isPermission: "FabricStockTransferEdit",
  },
  {
    path: "/store/fabric-transfer/list",
    exact: true,
    name: "fabric transfer List",
    component: FabricStockTransferList,
    isPermission: "FabricStockTransferList",
  },

  {
    path: "/store/roll/create-roll",
    exact: true,
    name: "Create Roll",
    component: RollCreate,
    isPermission: "RollCreate",
  },
  {
    path: "/store/roll/edit/:buyerid/:seasonid/:invoiceno",
    exact: true,
    name: "Edit Roll",
    component: RollEdit,
    isPermission: "RollEdit",
  },
  {
    path: "/store/roll/roll-list",
    exact: true,
    name: "Roll List",
    component: RollList,
    isPermission: "RollList",
  },

  {
    path: "/store/inspection/inspection-create",
    exact: true,
    name: "Create Inspection",
    component: GrnInspectionCreate,
    isPermission: "GrnInspectionCreate",
  },
  {
    path: "/store/inspection/inspection/:Id",
    exact: true,
    name: "Edit Inspection",
    component: GrnInspectionEdit,
    isPermission: "GrnInspectionEdit",
  },
  {
    path: "/store/inspection/inspection-list",
    exact: true,
    name: "Inspection List",
    component: GrnInspectionList,
    isPermission: "GrnInspectionList",
  },

  {
    path: "/store/inspection-scan/inspection-scan-create",
    exact: true,
    name: "Create Inspection By Scan",
    component: InspectionByScanCreate,
    isPermission: "InspectionByScanCreate",
  },
  {
    path: "/store/inspection-scan/inspection-scan/:Id",
    exact: true,
    name: "Edit Inspection By Scan",
    component: InspectionByScanEdit,
    isPermission: "InspectionByScanEdit",
  },
  {
    path: "/store/inspection-scan/inspection-scan-list",
    exact: true,
    name: "Inspection By Scan List",
    component: InspectionByScanList,
    isPermission: "InspectionByScanList",
  },

  {
    path: "/store/inspection/gsm-shrinkage",
    exact: true,
    name: "gsm shrinkage",
    component: GsmAndShrinkageCreate,
    isPermission: "GsmAndShrinkageCreate",
  },
  {
    path: "/store/inspection/gsm-shrinkage/:Id",
    exact: true,
    name: "Edit gsm shrinkage",
    component: GsmAndShrinkageEdit,
    isPermission: "GsmAndShrinkageEdit",
  },
  {
    path: "/store/inspection/gsm-shrinkage-list",
    exact: true,
    name: "Gsm And Shrinkage",
    component: GsmAndShrinkageList,
    isPermission: "GsmAndShrinkageList",
  },

  {
    path: "/store/inspection/:Id",
    exact: true,
    name: "Edit Inspection",
    component: InspectionEdit,
    isPermission: "InspectionEdit",
  },
  {
    path: "/store/inspection-list",
    exact: true,
    name: "Inspection List",
    component: Inspection,
    isPermission: "Inspection",
  },

  {
    path: "/store/goods-received/goods-received-create",
    exact: true,
    name: "Create Goods Received",
    component: StoreGoodsReceivedCreate,
    isPermission: "StoreGoodsReceivedCreate",
  },
  {
    path: "/store/goods-received/goods-received-edit/:Id",
    exact: true,
    name: "Edit Goods Received",
    component: StoreGoodsReceivedEdit,
    isPermission: "StoreGoodsReceivedEdit",
  },
  {
    path: "/store/goods-received/goods-received-list",
    exact: true,
    name: "Goods Received List",
    component: StoreGoodsReceivedList,
    isPermission: "StoreGoodsReceivedList",
  },
  {
    path: "/store/setup/warehouse-location/location-create",
    exact: true,
    name: "Create Warehouse Location",
    component: WarehouseLocationCreate,
    isPermission: "WarehouseLocationCreate",
  },
  {
    path: "/store/setup/warehouse-location/location-edit/:Id",
    exact: true,
    name: "Edit Warehouse Location",
    component: WarehouseLocationEdit,
    isPermission: "WarehouseLocationEdit",
  },
  {
    path: "/store/setup/warehouse-location/location-list",
    exact: true,
    name: "Warehouse Location List",
    component: WarehouseLocationList,
    isPermission: "WarehouseLocationList",
  },
  {
    path: "/store/setup/invoicereceived/invoice-received-create",
    exact: true,
    name: "Create Invoice Received",
    component: InvoiceReceivedCreate,
    isPermission: "InvoiceReceivedCreate",
  },
  {
    path: "/store/setup/invoicereceived/invoice-received-edit/:Id",
    exact: true,
    name: "Edit Invoice Received",
    component: InvoiceReceivedEdit,
    isPermission: "InvoiceReceivedEdit",
  },
  {
    path: "/store/setup/invoicereceived/invoice-received-list",
    exact: true,
    name: "Invoice Received List",
    component: InvoiceReceivedList,
    isPermission: "InvoiceReceivedList",
  },
  /********************************************/
  /********************************************/
  /*****************Store end******************/
  /********************************************/
  /********************************************/
  /*
  //opex start
  {
    path: "/opx/board",
    exact: true,
    name: "Opx Board",
    component: OpxBoard,
    isPermission: "OpxBoard",
  },
  {
    path: "/opex/board-mgt",
    exact: true,
    name: "Opx Board Mgt",
    component: OpxBoardMgt,
    isPermission: "OpxBoardMgt",
  },
  {
    path: "/opex/setup/problem-type-create",
    exact: true,
    name: "Create Problem Type",
    component: ProblemTypeCrete,
    isPermission: "ProblemTypeCrete",
  },
  {
    path: "/opex/setup/dept-depthead/depthead-create",
    exact: true,
    name: "Create Dept DeptHead",
    component: DeptDeptHeadCreate,
    isPermission: "DeptDeptHeadCreate",
  },
  {
    path: "/opex/setup/problem-type-edit/:Id",
    exact: true,
    name: "Edit Problem Type",
    component: ProblemTypeEdit,
    isPermission: "ProblemTypeEdit",
  },
  {
    path: "/opex/setup/problem-type-list",
    exact: true,
    name: "Problem Type List",
    component: ProblemTypeList,
    isPermission: "ProblemTypeList",
  },
  {
    path: "/opex/problem_collection_and_solution/problem_collection_create",
    exact: true,
    name: "Problem Collection Create",
    component: ProblemCollectionCreate,
    isPermission: "ProblemCollectionCreate",
  },
  {
    path: "/opex/problem_collection_and_solution/problem_collection_edit/:Id",
    exact: true,
    name: "Edit Problem Collection",
    component: ProblemCollectionEdit,
    isPermission: "ProblemCollectionEdit",
  },
  {
    path: "/opex/problem_collection_and_solution/problem_collection_list",
    exact: true,
    name: "Problem Collection List",
    component: ProblemCollectionList,
    isPermission: "ProblemCollectionList",
  },
  {
    path: "/opex/problem_collection_and_solution/solution",
    exact: true,
    name: "Solution",
    component: Solution,
    isPermission: "Solution",
  },
  {
    path: "/Opx/OpxReport",
    exact: true,
    name: "Opex Report",
    component: OpxReport,
    isPermission: "OpxReport",
  },

  // opex end

  {
    path: "/fin/create-price",
    exact: true,
    name: "Create price",
    component: CreateStyleWisePrice,
    isPermission: "CreateStyleWisePrice",
  },
  {
    path: "/fin/edit-price/:Id",
    exact: true,
    name: "Edit price",
    component: EditStyleWisePrice,
    isPermission: "EditStyleWisePrice",
  },
  {
    path: "/fin/price-list",
    exact: true,
    name: "price List",
    component: StyleWisePriceList,
    isPermission: "StyleWisePriceList",
  },
  {
    path: "/fin/warehoure-line-capacity-create",
    exact: true,
    name: "Create Warehoure Line Capacity",
    component: WarehouseLineCapacityCreate,
    isPermission: "WarehouseLineCapacityCreate",
  },

  {
    path: "/fin/create-opening-stock",
    exact: true,
    name: "Create Opening Stock",
    component: WarehouseOpeningStockCreate,
    isPermission: "WarehouseOpeningStockCreate",
  },
  {
    path: "/fin/edit-opening-stock/:Id",
    exact: true,
    name: "Edit Opening Stock",
    component: EditWarehouseOpeningStock,
    isPermission: "EditWarehouseOpeningStock",
  },
  {
    path: "/fin/opening-stock-list",
    exact: true,
    name: "Opening Stock List",
    component: WarehouseOpeningStockList,
    isPermission: "WarehouseOpeningStockList",
  },
  {
    path: "/realpo/po-list",
    exact: true,
    name: "Real Po Convert",
    component: RealPoList,
    isPermission: "RealPoList",
  },
  {
    path: "/realpo/po-create",
    exact: true,
    name: "Create real po",
    component: RealPoCreate,
    isPermission: "RealPoCreate",
  },
  {
    path: "/realpo/po-edit/:Id",
    exact: true,
    name: "Edit real po",
    component: RealPoEdit,
    isPermission: "RealPoEdit",
  },
  {
    path: "/realpo/real-po-carton-Back",
    exact: true,
    name: "Real Po Carton Back",
    component: RealPoConvertBack,
    isPermission: "RealPoConvertBack",
  },
  {
    path: "/store/accessories/issue",
    exact: true,
    name: "Accessories Issue",
    component: AccessoriesIssueCreate,
    isPermission: "AccessoriesIssueCreate",
  },
  {
    path: "/store/accessories/issue/:Id",
    exact: true,
    name: "Accessories Issue Edit",
    component: AccessoriesIssueEdit,
    isPermission: "AccessoriesIssueEdit",
  },
  {
    path: "/store/accessories/issue-list",
    exact: true,
    name: "Accessories Issue List",
    component: AccessoriesIssueList,
    isPermission: "AccessoriesIssueList",
  },
  {
    path: "/finishing/viber-photo-report",
    exact: true,
    name: "Viber Photo Report",
    component: ViberPhotoReport,
    isPermission: "ViberPhotoReport",
  },
  {
    path: "/qa/inspection-details",
    exact: true,
    name: "Inspection Details Report",
    component: QualityAssurance,
    isPermission: "QualityAssurance",
  },
  {
    path: "/qa/iquality-of-fabric",
    exact: true,
    name: "Quality Of Fabric",
    component: QualityOfFabric,
    isPermission: "QualityOfFabric",
  },
  {
    path: "/qa/report/gsm-shrinkage",
    exact: true,
    name: "Gsm and Shrinkage Report",
    component: GsmAndShrinkageReport,
    isPermission: "GsmAndShrinkageReport",
  },
  {
    path: "/qa/report/shrinkage",
    exact: true,
    name: "Shrinkage Report",
    component: ShrinkageReport,
    isPermission: "ShrinkageReport",
  },
  {
    path: "/qa/report/csv-shade",
    exact: true,
    name: "csv and shade Report",
    component: CsvAndShadeReport,
    isPermission: "CsvAndShadeReport",
  },

  {
    path: "/reports/mgmt-report",
    exact: true,
    name: "MGMT Report",
    component: MGMTReport,
    isPermission: "MGMTReport",
  },
  {
    path: "/reports/mgmt-cutToShip",
    exact: true,
    name: "Cut To Ship",
    component: CutToShip,
    isPermission: "CutToShip",
  },
  {
    path: "/ppc/wash/buyer-factory",
    exact: true,
    name: "Buyer Recommended Factory Setup",
    component: BuyerWiseFactoryCreate,
    isPermission: "BuyerWiseFactoryCreate",
  },
  {
    path: "/ppc/wash/buyer-factory-edit/:Id",
    exact: true,
    name: "Buyer Recommended Factory Edit",
    component: BuyerWiseFactoryEdit,
    isPermission: "BuyerWiseFactoryEdit",
  },
  {
    path: "/ppc/wash/buyer/factory-list",
    exact: true,
    name: "Buyer Recommended Factory List",
    component: BuyerWiseFactoryList,
    isPermission: "BuyerWiseFactoryList",
  },

  {
    path: "/ppc/wash/style-declare",
    exact: true,
    name: "Style Declare",
    component: StylewiseWashDeclareCreate,
    isPermission: "StylewiseWashDeclareCreate",
  },
  {
    path: "/ppc/wash/style-declare-edit/:Id",
    exact: true,
    name: "Style Declare Edit",
    component: StylewiseWashDeclareEdit,
    isPermission: "StylewiseWashDeclareEdit",
  },
  {
    path: "/ppc/wash/style-declare-list",
    exact: true,
    name: "Style Declare List",
    component: StylewiseWashDeclareList,
    isPermission: "StylewiseWashDeclareList",
  },

  {
    path: "/store/material-inventory-handover",
    exact: true,
    name: "Inventory Status",
    component: GoodsReceiveWithDate,
    isPermission: "GoodsReceiveWithDate",
  },
  {
    path: "/ppc/wash/send-to-wash",
    exact: true,
    name: "Send To Wash",
    component: SendToWashCreate,
    isPermission: "SendToWashCreate",
  },
  {
    path: "/ppc/wash/send-to-wash-edit/:Id",
    exact: true,
    name: "Edit Wash Sent",
    component: SendToWashEdit,
    isPermission: "SendToWashEdit",
  },
  {
    path: "/ppc/wash/send-to-wash-list",
    exact: true,
    name: "Wash Sent List",
    component: SendToWashList,
    isPermission: "SendToWashList",
  },

  {
    path: "/ppc/wash/wash-receive",
    exact: true,
    name: "Wash Receive",
    component: WashReceiveSummaryCreate,
    isPermission: "WashReceiveSummaryCreate",
  },
  {
    path: "/ppc/wash/wash-receive-edit/:Id",
    exact: true,
    name: "Edit Wash Receive",
    component: WashReceiveSummaryEdit,
    isPermission: "WashReceiveSummaryEdit",
  },
  {
    path: "/ppc/wash/wash-receive-list",
    exact: true,
    name: "Wash Receive List",
    component: WashReceiveSummaryList,
    isPermission: "WashReceiveSummaryList",
  },
  {
    path: "/qa/mill-performance",
    exact: true,
    name: "Mill Performance Report",
    component: MillPerformance,
    isPermission: "MillPerformance",
  },
  {
    path: "/ie/effidap/production_process",
    exact: true,
    name: "EFFIDAP Data Process",
    component: EffiDapProcess,
    isPermission: "EffiDapProcess",
  },
  {
    path: "/productionorder/hodatamgmt/dataprocess",
    exact: true,
    name: "Head Office PO Process",
    component: HODataProess,
    isPermission: "HODataProess",
  },
  {
    path: "/ppc/wash/gatepass-list",
    exact: true,
    name: "Gatepass List",
    component: GatepassListList,
    isPermission: "GatepassListList",
  },

  {
    path: "/store/common-item/create",
    exact: true,
    name: "Create Common-item ",
    component: CommonItemCreate,
    isPermission: "CommonItemCreate",
  },
  {
    path: "/store/common-item/edit/:Id",
    exact: true,
    name: "Edit Common-item",
    component: CommonItemEdit,
    isPermission: "CommonItemEdit",
  },
  {
    path: "/store/common-item/list",
    exact: true,
    name: "Common-item List",
    component: CommonItemList,
    isPermission: "CommonItemList",
  },

  {
    path: "/store/common-item-issue/create",
    exact: true,
    name: "Create Common-item-issue",
    component: CommonItemIssueCreate,
    isPermission: "CommonItemIssueCreate",
  },
  {
    path: "/store/common-item-issue/edit/:Id",
    exact: true,
    name: "Edit Common-item-issue",
    component: CommonItemIssueEdit,
    isPermission: "CommonItemIssueEdit",
  },
  {
    path: "/store/common-item-issue/list",
    exact: true,
    name: "Common-item-issue List",
    component: CommonItemIssueList,
    isPermission: "CommonItemIssueList",
  },
  {
    path: "/store/roll-rack-management",
    exact: true,
    name: "Store Roll and Rack Management",
    component: RollLocationManagement,
    isPermission: "RollLocationManagement",
  },
*/
  /******************************************************************/
  /******************************************************************/
  /********************Fair Shop Route Start*************************/
  /******************************************************************/
  /******************************************************************/

  {
    path: "/fairshop/setup/mesurementunit/mesurementunit-list",
    exact: true,
    name: "Mesurement Unit List",
    component: MesurementUnitList,
    isPermission: "MesurementUnitList",
  },
  {
    path: "/fairshop/setup/mesurementunit/create-mesurementunit",
    exact: true,
    name: "Create Mesurement Unit",
    component: CreateMesurementUnit,
    isPermission: "CreateMesurementUnit",
  },
  {
    path: "/fairshop/setup/mesurementunit/edit-mesurementunit/:Id",
    exact: true,
    name: "Edit Mesurement Unit",
    component: EditMesurementUnit,
    isPermission: "EditMesurementUnit",
  },

  {
    path: "/fairshop/setup/brand/brand-list",
    exact: true,
    name: "Brand List",
    component: FSMBrandList,
    isPermission: "FSMBrandList",
  },
  {
    path: "/fairshop/setup/brand/create-brand",
    exact: true,
    name: "Create Brand",
    component: CreateFSMBrand,
    isPermission: "CreateFSMBrand",
  },
  {
    path: "/fairshop/setup/brand/edit-brand/:Id",
    exact: true,
    name: "Edit Item",
    component: EditFSMBrand,
    isPermission: "EditFSMBrand",
  },

  {
    path: "/fairshop/setup/item/item-list",
    exact: true,
    name: "Item List",
    component: FSMItemList,
    isPermission: "FSMItemList",
  },
  {
    path: "/fairshop/setup/item/create-item",
    exact: true,
    name: "Create Item",
    component: CreateFSMItem,
    isPermission: "CreateFSMItem",
  },
  {
    path: "/fairshop/setup/item/edit-item/:Id",
    exact: true,
    name: "Edit Item",
    component: EditFSMItem,
    isPermission: "EditFSMItem",
  },

  {
    path: "/fairshop/setup/hierarchy/hierarchy-list",
    exact: true,
    name: "Hierarchy List",
    component: FSMHierarchyList,
    isPermission: "FSMHierarchyList",
  },
  {
    path: "/fairshop/setup/hierarchy/create-hierarchy",
    exact: true,
    name: "Create Hierarchy",
    component: CreateFSMHierarchy,
    isPermission: "CreateFSMHierarchy",
  },
  {
    path: "/fairshop/setup/hierarchy/edit-hierarchy/:Id",
    exact: true,
    name: "Edit Hierarchy",
    component: EditFSMHierarchy,
    isPermission: "EditFSMHierarchy",
  },

  {
    path: "/fairshop/setup/transactiontype/transactiontype-list",
    exact: true,
    name: "Transaction Type List",
    component: FSMTransactionTypeList,
    isPermission: "FSMTransactionTypeList",
  },
  {
    path: "/fairshop/setup/transactiontype/create-transactiontype",
    exact: true,
    name: "Create Transaction Type",
    component: CreateFSMTransactionType,
    isPermission: "CreateFSMTransactionType",
  },
  {
    path: "/fairshop/setup/transactiontype/edit-transactiontype/:Id",
    exact: true,
    name: "Edit Transaction Type",
    component: EditFSMTransactionType,
    isPermission: "EditFSMTransactionType",
  },

  {
    path: "/fairshop/setup/store/store-list",
    exact: true,
    name: "Store List",
    component: FSMStoreList,
    isPermission: "FSMStoreList",
  },

  {
    path: "/fairshop/setup/store/create-store",
    exact: true,
    name: "Create Store",
    component: CreateFSMStore,
    isPermission: "CreateFSMStore",
  },
  {
    path: "/fairshop/setup/store/edit-store/:Id",
    exact: true,
    name: "Edit Store",
    component: EditFSMStore,
    isPermission: "EditFSMStore",
  },

  //Working By joy

  {
    path: "/fairshop/setup/VoucherType/VoucherType-list",
    exact: true,
    name: "Voucher Type List",
    component: FSMVoucherTypeList,
    isPermission: "FSMVoucherTypeList",
  },

  {
    path: "/fairshop/setup/VoucherType/create-VoucherType",
    exact: true,
    name: "Create Voucher Type",
    component: CreateFSMVoucherType,
    isPermission: "CreateFSMVoucherType",
  },
  {
    path: "/fairshop/setup/VoucherType/edit-VoucherType/:Id",
    exact: true,
    name: "Edit Voucher Type",
    component: EditFSMVoucherType,
    isPermission: "EditFSMVoucherType",
  },

  {
    path: "/fairshop/setup/locationMapping/locationMapping-list",
    exact: true,
    name: "Location Mapping List",
    component: FSMLocationMappingList,
    isPermission: "FSMLocationMappingList",
  },

  {
    path: "/fairshop/setup/locationMapping/create-locationMapping",
    exact: true,
    name: "Create Location Mapping",
    component: CreateFSMLocationMapping,
    isPermission: "CreateFSMLocationMapping",
  },
  {
    path: "/fairshop/setup/locationMapping/edit-locationMapping/:Id",
    exact: true,
    name: "Edit Location Mapping",
    component: EditFSMLocationMapping,
    isPermission: "EditFSMLocationMapping",
  },
  //------

  {
    path: "/fairshop/setup/polysize/polysize-list",
    exact: true,
    name: "Poly Size Name List",
    component: FSMPolySizeList,
    isPermission: "FSMPolySizeList",
  },

  {
    path: "/fairshop/setup/polysize/create-polysize",
    exact: true,
    name: "Create Poly Size Name",
    component: CreateFSMPolySize,
    isPermission: "CreateFSMPolySize",
  },
  {
    path: "/fairshop/setup/polysize/edit-polysize/:Id",
    exact: true,
    name: "Edit Poly Size Name",
    component: EditFSMPolySize,
    isPermission: "EditFSMPolySize",
  },

  {
    path: "/fairshop/setup/storewiseitem/storewiseitem-list",
    exact: true,
    name: "Store Wise Item List",
    component: FSMStoreWiseItemList,
    isPermission: "FSMStoreWiseItemList",
  },

  {
    path: "/fairshop/setup/storewiseitem/create-storewiseitem",
    exact: true,
    name: "Create Store Wise Item",
    component: CreateFSMStoreWiseItem,
    isPermission: "CreateFSMStoreWiseItem",
  },
  {
    path: "/fairshop/setup/storewiseitem/edit-storewiseitem/:Id",
    exact: true,
    name: "Edit Store Wise Item",
    component: EditFSMStoreWiseItem,
    isPermission: "EditFSMStoreWiseItem",
  },

  {
    path: "/fairshop/salesrate/salesrate-list",
    exact: true,
    name: "Sales Rate List",
    component: FSMSalesRateList,
    isPermission: "FSMSalesRateList",
  },
  {
    path: "/fairshop/salesrate/create-salesrate",
    exact: true,
    name: "Create Sales Rate ",
    component: CreateFSMSalesRate,
    isPermission: "CreateFSMSalesRate",
  },
  {
    path: "/fairshop/salesrate/edit-salesrate/:Id",
    exact: true,
    name: "Edit Sales Rate ",
    component: EditFSMSalesRate,
    isPermission: "EditFSMSalesRate",
  },

  {
    path: "/fairshop/stockinventory/stockinventory-list",
    exact: true,
    name: "Stock Inventory List",
    component: FSMStockInventoryList,
    isPermission: "FSMStockInventoryList",
  },

  {
    path: "/fairshop/stockinventory/create-stockinventory/:Id",
    exact: true,
    name: "Stock Inventory Entry",
    component: CreateFSMStockInventory,
    isPermission: "CreateFSMStockInventory",
  },
  {
    path: "/fairshop/stockinventory/set-stocklimit",
    exact: true,
    name: "Set Sales Quantity Limit",
    component: SetFSMStockLimit,
    isPermission: "SetFSMStockLimit",
  },

  {
    path: "/fairshop/setup/accounthead/accounthead-list",
    exact: true,
    name: "Account Head List",
    component: FSMAccountheadList,
    isPermission: "FSMAccountheadList",
  },
  {
    path: "/fairshop/setup/accounthead/create-accounthead",
    exact: true,
    name: "Create Account Head",
    component: CreateFSMAccounthead,
    isPermission: "CreateFSMAccounthead",
  },
  {
    path: "/fairshop/setup/accounthead/edit-accounthead/:Id",
    exact: true,
    name: "Edit Account Head",
    component: EditFSMAccounthead,
    isPermission: "EditFSMAccounthead",
  },

  //Working By Add shamim
  {
    path: "/fairshop/transaction/transaction-list",
    exact: true,
    name: "Point of Sales (POS)",
    component: FSMTransaction,
    isPermission: "FSMTransaction",
  },
   {
    path: "/fairshop/transaction/Order-Collection",
    exact: true,
    name: "Order Collection",
    component: FSMOrderCollection,
    isPermission: "FSMOrderCollection", 
  },
  {
    path: "/fairshop/transaction/Order-Collection-POS",
    exact: true,
    name: "Direct Sale", 
    component: FSMOrderCollectionPOS,
    isPermission: "FSMOrderCollectionPOS", 
  },
  {
    path: "/fairshop/transaction/salesreturn-list",
    exact: true,
    name: "Sales Return List",
    component: FSMSalesReturn,
    isPermission: "FSMSalesReturn",
  },
  {
    path: "/fairshop/transaction/sales-cancel",
    exact: true,
    name: "Sales Cancellation",
    component: FSMSalesCancel,
    isPermission: "FSMSalesCancel",
  },
  {
    path: "/fairshop/transaction/requisition-list",
    exact: true,
    name: "Item Requisition",
    component: FSMRequisition,
    isPermission: "FSMRequisition",
  },
  {
    path: "/fairshop/transaction/add-to-cart",
    exact: true,
    name: "Add To Cart",
    component: FSMAddToCart,
    isPermission: "FSMAddToCart", 
  },
  {
    path: "/fairshop/transaction/cart-list", 
    exact: true,
    name: "Cart List", 
    component: FSMCartList,
    isPermission: "FSMCartList", 
  },
  {
    path: "/fairshop/transaction/order-station",
    exact: true,
    name: "Order Station",
    component: FSMOrderStation,
    isPermission: "FSMOrderStation",
  },
  {
    path: "/fairshop/transaction/view-requisition/:Id",
    exact: true,
    name: "Item Requisition Details",
    component: FSMViewRequisition,
    isPermission: "FSMViewRequisition",
  },

  {
    path: "/fairshop/approval/confirmation/confirmation-list",
    exact: true,
    name: "Requisition Confirm List",
    component: FSMConfirmation,
    isPermission: "FSMConfirmation",
  },
  {
    path: "/fairshop/approval/Monthly-Bill-Approval",
    exact: true,
    name: "Monthly Bill Approval",
    component: FSMMonthlyBillApproval,
    isPermission: "FSMMonthlyBillApproval",
  },
  {
    path: "/fairshop/approval/confirmation/view-confirmation/:Id",
    exact: true,
    name: "Requisition Declaration",
    component: FSMViewConfirmation,
    isPermission: "FSMViewConfirmation",
  },
  {
    path: "/fairshop/dashboard/dashboard-list",
    exact: true,
    name: "FPC Dashboard",
    component: FSMDashboard,
    isPermission: "FSMDashboard", 
  },

  {
    path: "/fairshop/approval/salarydeduction/membercreditadd-list",
    exact: true,
    name: "Adding Member Credit",
    component: FSMMemberCreditAdd,
    isPermission: "FSMMemberCreditAdd",
  }
  ,
  {
    path: "/fairshop/approval/salarydeduction/billgenerateadd-list",
    exact: true,
    name: "Bill Generate",
    component:  FSMBillGenerate,
    isPermission: "FSMBillGenerate",   
  },
  {
    path: "/fairshop/approval/salarydeduction/salarydeductionreset-list",
    exact: true,
    name: "Salary Deduction Reset",
    component: FSMSalaryDeductionReset,
    isPermission: "FSMSalaryDeductionReset",
  },
  {
    path: "/fairshop/approval/salarydeduction/salarydeductionlocked-list",
    exact: true,
    name: "Salary Deduction Locked",
    component: FSMSalaryDeductionLocked,
    isPermission: "FSMSalaryDeductionLocked",
  },
  {
    path: "/fairshop/approval/salarydeduction/yearlyclosing",
    exact: true,
    name: "Yearly Closing",
    component: FSMYearlyClosing,
    isPermission: "FSMYearlyClosing",
  },
  {
    path: "/fairshop/delivery/locationassign-list",
    exact: true,
    name: "Delivery Confirm List",
    component: FSMLocationAssign,
    isPermission: "FSMLocationAssign",
  },
  {
    path: "/fairshop/delivery/view-locationassign/:Id",
    exact: true,
    name: "Delivery Location Declaration",
    component: FSMViewLocationAssign,
    isPermission: "FSMViewLocationAssign",
  },

  {
    path: "/fairshop/delivery/packaging-list",
    exact: true,
    name: "Packaging Invoice List",
    component: FSMPackaging,
    isPermission: "FSMPackaging",
  },
  {
    path: "/fairshop/delivery/view-packaging/:Id",
    exact: true,
    name: "Set Invoice Packaging",
    component: FSMViewPackaging,
    isPermission: "FSMViewPackaging",
  },
  {
    path: "/fairshop/delivery/delivery-list",
    exact: true,
    name: "Delivery Confirm List",
    component: FSMDelivery,
    isPermission: "FSMDelivery",
  },
  {
    path: "/fairshop/delivery/view-delivery/:Id",
    exact: true,
    name: "Delivery Declaration",
    component: FSMViewDelivery,
    isPermission: "FSMViewDelivery",
  },
  {
    path: "/fairshop/delivery/delivery-point",
    exact: true,
    name: "Delivery Point",
    component: FSMDlvryPoint,
    isPermission: "FSMDlvryPoint",
  },
  {
    path: "/fairshop/delivery/Delivery-Auto-Print",
    exact: true,
    name: "Delivery Auto Print",
    component: FSMDeliveryAutoPrint,
    isPermission: "FSMDeliveryAutoPrint",
  },
  {
    path: "/fairshop/delivery/delivery-check-point",
    exact: true,
    name: "Delivery Check Point",
    component: FSMDlvryCheckPoint,
    isPermission: "FSMDlvryCheckPoint",
  },


  // report function

  {
    path: "/fairshop/report/TransactionSummary-List",
    exact: true,
    name: "Transaction Summary",
    component: FSMTransactionSummary,
    isPermission: "FSMTransactionSummary",
  },

  {
    path: "/fairshop/report/InvoiceWiseRpt-List",
    exact: true,
    name: "Invoice Wise Report",
    component: FSMInvoiceWiseReport,
    isPermission: "FSMInvoiceWiseReport",
  },

//#region Add Shamim Date:2024-09-03

//{
 
 
 // path: "/fairshop/report/stocksummaryreport-ListTest",
  //exact: true,
  //name: "Inventory Stock Summary Test",
  //component: FSMStockSummaryReportTest,
  //isPermission: "FSMStockSummaryReportTest",
//},

//#endregion



  {
    path: "/fairshop/report/stocksummaryreport-List",
    exact: true,
    name: "Inventory Stock Summary",
    component: FSMStockSummaryReport,
    isPermission: "FSMStockSummaryReport",
  },

  {
    path: "/fairshop/report/ItemWiseTransactionSummary-List",
    exact: true,
    name: "Item Wise Transaction Summary",
    component: FSMItemWiseTransactionSummary,
    isPermission: "FSMItemWiseTransactionSummary",
  },

  {
    path: "/fairshop/report/monthlydeduction-List",
    exact: true,
    name: "Monthly Deduction List",
    component: FSMMonthlyDeductionList,
    isPermission: "FSMMonthlyDeductionList",
  },
  {
    path: "/fairshop/report/monthlytransactionsummary-List",
    exact: true,
    name: "Monthly Transaction Summary Report",
    component: FSMMonthlyTransactionSummary,
    isPermission: "FSMMonthlyTransactionSummary",
  },
  {
    path: "/fairshop/report/individualtransaction-list",
    exact: true,
    name: "Individual Transaction  Report",
    component: FSMIndividualTransaction,
    isPermission: "FSMIndividualTransaction",
  },

  {
    path: "/fairshop/report/SalesSummary-list",
    exact: true,
    name: "Sales Summary Report",
    component: FSMSalesSummary,
    isPermission: "FSMSalesSummary",
  },
  {
    path: "/fairshop/report/Delivery-Slip",
    exact: true,
    name: "Delivery Slip Report",
    component:  FSMDeliverySlip,
    isPermission: "FSMDeliverySlip",
  },
  {
    path: "/fairshop/report/Monthly-Bill",
    exact: true,
    name: "Monthly Bill Report",
    component: FSMMonthlyBill,
    isPermission: "FSMMonthlyBill", 
  }, 
  {
    path: "/fairshop/report/SalesSummary-WithItem", 
    exact: true,
    name: "Sales Summary With Item Report",
    component:  FSMSalesSummaryWithItem, 
    isPermission: "FSMSalesSummaryWithItem",
  },

   {
    path: "/fairshop/report/DailyPackingQty", 
    exact: true,
    name: "Daily Packing Qty",
    component:  FSMDailyPackingQty, 
    isPermission: "FSMDailyPackingQty",
  },  

  //Voucher-Report
  {
    path: "/fairshop/VoucherReport/Voucher-List",
    exact: true,
    name: "Voucher List Report",
    component:  FSMVoucherList, 
    isPermission: "FSMVoucherList",
  },
   {
    path: "/fairshop/VoucherReport/Voucher-Details",
    exact: true,
    name: "Voucher Details Report",
    component:  FSMVoucherDetails, 
    isPermission: "FSMVoucherDetails",  
  }, 
  {
    path: "/fairshop/VoucherReport/Ledger", 
    exact: true,
    name: "Ledger Report",
    component:  FSMLedger, 
    isPermission: "FSMLedger",  
  }, 
  {
    path: "/fairshop/VoucherReport/TrailBalance", 
    exact: true,
    name: "Trail Balance Report",
    component:  FSMTrailBalance, 
    isPermission: "FSMTrailBalance",  
  }, 
  // Ladger PolicyInformation
  {
    path: "/fairshop/employeecredit/employeecredit-list",
    exact: true,
    name: "Employee Credit Policy List",
    component: FSMEmployeeCreditList,
    isPermission: "FSMEmployeeCreditList",
  },
  {
    path: "/fairshop/employeecredit/create-employeecredit",
    exact: true,
    name: "Create Employee Credit Policy",
    component: CreateFSMEmployeeCredit,
    isPermission: "CreateFSMEmployeeCredit",
  },
  {
    path: "/fairshop/employeecredit/edit-employeecredit/:Id",
    exact: true,
    name: "Edit Employee Credit Policy",
    component: EditFSMEmployeeCredit,
    isPermission: "EditFSMEmployeeCredit",
  },
  {
    path: "/fairshop/PolicyInformation/voucher-typeWise-accountassign",
    exact: true,
    name: "Voucher Type Wise Account Assign",
    component: FSMVoucherTypeWiseAccountAssign,
    isPermission: "FSMVoucherTypeWiseAccountAssign",
  },
  {
    path: "/fairshop/PolicyInformation/VTWiseAccDRCR",
    exact: true,
    name: "VoucherType Wise Account Head Checking Debit / Credit List",
    component: FSMVTWiseAccDRCR,
    isPermission: "FSMVTWiseAccDRCR",
  },
  {
    path: "/fairshop/PolicyInformation/WorkerAssignCategory",
    exact: true,
    name: "Worker Assign Category List",
    component: FSMWorkerAssignCategory,
    isPermission: "FSMWorkerAssignCategory",
  },
  // Ladger Transaction
  {
    path: "/fairshop/voucherentry/voucher-entry",
    exact: true,
    name: "Voucher Entry Panel",
    component: FSMVoucherEntry,
    isPermission: "FSMVoucherEntry",
  },
  //------

  /******************************************************************/
  /******************************************************************/
  /********************Fair Route Const End**************************/
  /******************************************************************/
  /******************************************************************/
];
export default routes;
