using AdminPanel.Hubs;
using Microsoft.Extensions.DependencyInjection;
using RepositoryLayer.DBConnection;
using RepositoryLayer.IRepository;
using RepositoryLayer.Repository;
using RepositoryLayer.Repository.AnotherApps;
using RepositoryLayer.Repository.Common;
using RepositoryLayer.Repository.Dashboard;
using RepositoryLayer.Repository.FairShopManagement.DeliveryPoint;
using RepositoryLayer.Repository.FairShopManagement.EmployeeCreditPolicy;
using RepositoryLayer.Repository.FairShopManagement.LadgerTransaction;
using RepositoryLayer.Repository.FairShopManagement.LadgerTransaction.FSM_ACC_Ledger;
using RepositoryLayer.Repository.FairShopManagement.Members_Credit;
using RepositoryLayer.Repository.FairShopManagement.PolicyManagement.VoucherWiseAccAssign;
using RepositoryLayer.Repository.FairShopManagement.PolicyManagement.VoucherWiseAccDRCRAssign;
using RepositoryLayer.Repository.FairShopManagement.PolicyManagement.WorkerWiseCategory;
using RepositoryLayer.Repository.FairShopManagement.SalesRate;
using RepositoryLayer.Repository.FairShopManagement.Setup.AccountHead;
using RepositoryLayer.Repository.FairShopManagement.Setup.Brand;
using RepositoryLayer.Repository.FairShopManagement.Setup.Hierarchy;
using RepositoryLayer.Repository.FairShopManagement.Setup.Item;
using RepositoryLayer.Repository.FairShopManagement.Setup.ItemGroup;
using RepositoryLayer.Repository.FairShopManagement.Setup.LocationMapping;
using RepositoryLayer.Repository.FairShopManagement.Setup.MesurementUnit;
using RepositoryLayer.Repository.FairShopManagement.Setup.ProcessingCostName;
using RepositoryLayer.Repository.FairShopManagement.Setup.Store;
using RepositoryLayer.Repository.FairShopManagement.Setup.Store_Wise_Item;
using RepositoryLayer.Repository.FairShopManagement.Setup.TransactionType;
using RepositoryLayer.Repository.FairShopManagement.Setup.VoucherType;
using RepositoryLayer.Repository.FairShopManagement.StockInventory;
using RepositoryLayer.Repository.FairShopManagement.Transaction;
using RepositoryLayer.Repository.KafKa;
using RepositoryLayer.Repository.SEC_BU_Section;
using RepositoryLayer.Repository.SEC_BU_SubSection;
using RepositoryLayer.Repository.SEC_Companys;
using RepositoryLayer.Repository.SEC_Departments;
using RepositoryLayer.Repository.SEC_Employee;
using RepositoryLayer.Repository.SEC_Floor;
using RepositoryLayer.Repository.SEC_Line;
using RepositoryLayer.Repository.SEC_SA_Menu;
using RepositoryLayer.Repository.SEC_SA_MenuAction;
using RepositoryLayer.Repository.SEC_SA_MenuPosition;
using RepositoryLayer.Repository.SEC_SA_Role;
using RepositoryLayer.Repository.SEC_Unit;

namespace AdminPanel
{
    public static class AddTransientServiceAll
    {
        public static IServiceCollection AddServiceRepository(this IServiceCollection services)
        {
            services.AddTransient<Isec_userinfosRepository, sec_userinfosRepository>();
            services.AddTransient<Isec_departmentsRepository, sec_departmentsRepository>();
            services.AddTransient<Isec_unitsRepository, sec_unitsRepository>();
            services.AddTransient<Isec_floorsRepository, sec_floorsRepository>();
            services.AddTransient<Isec_linesRepository, sec_linesRepository>();
            services.AddTransient<Isec_companysRepository, sec_companysRepository>();
            services.AddTransient<Isec_sa_menuRepository, sec_sa_menuRepository>();
            services.AddTransient<Isec_sa_menuactionRepository, sec_sa_menuactionRepository>();
            services.AddTransient<Isec_sa_menupositionRepository, sec_sa_menupositionRepository>();
            services.AddTransient<Isec_sa_roleRepository, sec_sa_roleRepository>();
            services.AddTransient<Isec_sa_employeeRepository, sec_sa_employeeRepository>();
            services.AddTransient<ICommonRepository, CommonRepository>();

            services.AddTransient<Isec_bu_sectionRepository, sec_bu_sectionRepository>();
            services.AddTransient<Isec_bu_subsectionRepository, sec_bu_subsectionRepository>();

            services.AddTransient<IAnotherAppsRepository, AnotherAppsRepository>();
            //Dashboard
            services.AddTransient<IDashboardRepository, DashboardRepository>();

            #region Fair Shop Management
            services.AddTransient<Ifsm_mesurementUnitsRepository, fsm_mesurementUnitsRepository>();
            services.AddTransient<Ifsm_hierarchysRepository, fsm_hierarchysRepository>();
            services.AddTransient<Ifsm_itemsRepository, fsm_itemsRepository>();
            services.AddTransient<Ifsm_brandsRepository, fsm_brandsRepository>();
            services.AddTransient<Ifsm_storesRepository, fsm_storesRepository>();
            services.AddTransient<Ifsm_transactionTypesRepository, fsm_transactionTypesRepository>();
            services.AddTransient<Ifsm_locationMappingsRepository, fsm_locationMappingsRepository>();
            services.AddTransient<Ifsm_store_Wise_ItemsRepository, fsm_store_Wise_ItemsRepository>();
            services.AddTransient<Ifsm_salesRatesRepository, fsm_salesRatesRepository>();
            services.AddTransient<Ifsm_stockInventorysRepository, fsm_stockInventorysRepository>();
            services.AddTransient<Ifsm_AccountHeadsRepository, fsm_AccountHeadsRepository>();
            services.AddTransient<Ifsm_processingCostNamesRepository, fsm_processingCostNamesRepository>();

            services.AddTransient<Ifsm_transactionsRepository, fsm_transactionsRepository>();
            services.AddTransient<Ifsm_members_CreditsRepository, fsm_members_CreditsRepository>();
            services.AddTransient<Ifsm_employeeCreditPolicysRepository, fsm_employeeCreditPolicysRepository>();

            //Ladger
            services.AddTransient<Ifsm_LadgerRepository, fsm_ladgerRepository>();
            services.AddTransient<Ifsm_VoucherTypeWiseAccountAssignRepository, fsm_voucherTypeWiseAccountAssignRepository>();
            services.AddTransient<Ifsm_VoucherTypeWiseAccountDRCRRepository, fsm_voucherTypeWiseAccountDRCRRepository>();
            services.AddTransient<Ifsm_voucherTypesRepository, fsm_voucherTypesRepository>();



            services.AddTransient<Ifsm_voucherTypesRepository, fsm_voucherTypesRepository>();
            services.AddTransient<Ifsm_voucherTypeWiseAccountRepository, fsm_voucherWiseAccAssignRepository>();
            services.AddTransient<Ifsm_voucherWiseAccDRCRAssignRepository, fsm_voucherWiseAccDRCRAssignRepository>();
            services.AddTransient<Ifsm_workerWiseCategoryRepository, fsm_workerWiseCategoryRepository>();
            services.AddTransient<Ifsm_FSM_ACC_LedgerRepository, fsm_FSM_ACC_LedgerRepository>();

            //TransactionOX
            services.AddTransient<Ifsm_transactionsOXRepository, fsm_transactionsOXRepository>();
            services.AddTransient<Ifsm_bs_policyDatasRepository, fsm_bs_policyDatasRepository>();
            services.AddTransient<IDataManager, DataManager>();
            services.AddTransient<Ifsm_deliverypointRepository, fsm_deliverypointRepository>();
            services.AddTransient<IConnectedUserDAL, ConnectedUserDAL>();
            services.AddTransient<INotificationMessageDal, NotificationMessageDal>(); 


            services.AddTransient<IConsumerRepository, ConsumerRepository>();
            services.AddTransient<Ifsm_items_group_Repository, fsm_items_Gruop_Repository>();
            #endregion

            return services;
        }
    }
}
