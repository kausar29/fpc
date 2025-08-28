using BusinessDataModel.Entities;
using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.Entities.FairShopManagement.Setup;
using BusinessDataModel.Entities.Security;
using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using RepositoryLayer.DBConnection;
using System;
using System.Collections.Generic;
using System.Data;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.Common
{
    public partial interface ICommonRepository
    {
        List<CommonDropdownEntity> GetDropDownCallType(string calltype);
        List<CommonDropdownEntity> GetDropDownPermitCallType(string calltype, int userid=0, int rowadd=0);        
        List<menu_submenu_menuactionEntity> get_user_delete_permission(string userid, string url);
        List<sec_userinfosEntity> GetDropDownUser(string any);

        #region Fair Shop Management
        List<CommonDropdownEntity> GetDropDownFSMCalculatedOperator();
        List<CommonDropdownEntity> GetDropDownFSMStockInventoryType();
        List<CommonDropdownEntity> GetDropDownDebitOrCredit(int id);
        List<CommonDropdownEntity> GetDropDownDiscountTypeMode();
        List<CommonDropdownEntity> GetDropDownTransactionTypeMode();
        List<CommonDropdownEntity> GetDropDownRequisitionTypeMode();
        #region Setup
        List<CommonDropdownEntity> GetDropDownFSMMesurementUnit();
        List<CommonDropdownEntity> GetDropDownFSMBrand();
        List<CommonDropdownEntity> GetDropDownFSMItem();
        List<CommonDropdownEntity> GetDropDownFSMHierarchyGroup();
        List<CommonDropdownEntity> GetDropDownFSMGroupWiseHierarchy(string id);
        List<CommonDropdownEntity> GetDropDownFSMLocationMapping();
        List<CommonDropdownEntity> GetDropDownFSMStore();
        List<CommonDropdownEntity> GetDropDownFSMAccountHead();
        List<CommonDropdownEntity> GetDropDownFSMTransactionType();
        #endregion
        #region Transaction 
        List<fsm_item_select_vm> GetFSMCommonDropDownItems(int parentid, int storeid, int locationid, long memberid, int isDirectSale = 0);
        List<fsm_item_select_vm> GetFSMCommonSelectByHierarchy(string callType, int parentid, int storeid, int locationid, int salesRateYesNo);
        List<fsm_item_select_vm> GetFSMCommonSelectForApps(int storeid, int locationid, long memberid,int itemgroupid);
        #endregion
        List<CommonDropdownEntity> GetFSMDropDownYear(int year=0);
        List<CommonDropdownEntity> GetFSMDropDownMonth();
        Task<List<fsm_bs_accounthead_dropdown>> GetFSMDropDownAccountHead(int param1);
        List<CommonDropdownEntity> GetDropDownFSMMEmployeeCategory();
        List<CommonDropdownEntity> GetDropDownFSMMtiffinGuestMember();
        Task<Dictionary<string, string>> GetDashboardCardData();
        Task<List<Dictionary<string, string>>> GetSalesBenefitSummary(int Year, int StoreId);
        Task<List<Dictionary<string, string>>> GetItemStock(int StoreId);
        Task<List<Dictionary<string, string>>> GetCurrentOrder(int StoreId);
        Task<DataTable> GetSalesBenefitSummaryExcel(int Year, int StoreId);
        Task<List<Dictionary<string, string>>> GetItemTransaction(int StoreId, string fromDate, string ToDate);
        Task<List<Dictionary<string, string>>> GetItemTransactionDetails(string fromDate, string ToDate, int StoreId, int ItemId, string TransactionTypeIds, string EmpCode);
        Task<List<Dictionary<string, string>>> GetUnpaidPayroll();
        Task<List<Dictionary<string, string>>> GetTop100Beneficiary(string fromDate, string ToDate , int topPerson, string empCode); 
        Task<List<Dictionary<string, string>>> GetBeneficiaryDetails(string fromDate, string ToDate, string EmpCode);
        Task<string> GetProductImage(string code);
        Task<List<fsm_item_select_vm>> GetDateWiseSalesRateByMember_bulk(List<int> itemidList, long memberid);
        Task<ResultObject> SaveInvoiceList(transaction_vm obj);
        Task<List<fsm_item_select_vm>> GetItemByMemberId(int storeid, int locationid, long memberid, int itemgroupid);
        Task<List<Dictionary<string, string>>> GetOrderCollection(string fromDate, string ToDate);
        Task<List<Dictionary<string, string>>> GetOrderListUserWise(string fromDate, string ToDate, int userId);
        Task<List<Dictionary<string, string>>> GetInvoiceTotalForCharts(string fromDate, string ToDate, int storeId = 0);
        Task<Input_Output_Vm> OrderAvailableTime(long memberid);
        Task<List<Dictionary<string, string>>> GetInventoryCommonData(int LoadOption = 0, string param1 = "", string param2 = "", string param3 = "");
        Task<Input_Output_Vm> ExcuteAllSmokeProc();

        #endregion
    }
}
