using BusinessDataModel.Entities;
using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.Entities.FairShopManagement.Setup;
using BusinessDataModel.Entities.Security;
using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using DAL.Common;
using Dapper;
using RepositoryLayer.DBConnection;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.Common
{
    public partial class CommonRepository : ICommonRepository
    {
        readonly CommonDataService _common = new CommonDataService();
        private readonly IDataManager _datamanager; 

        public CommonRepository( IDataManager dataManager)
        {
            _datamanager = dataManager; 
        }

        #region Call Type
        public List<CommonDropdownEntity> GetDropDownCallType(string calltype)
        {
            calltype = "get_" + calltype;
            return _common.Select_Data_List<CommonDropdownEntity>("DropDown_Select_Common", calltype);
        }
        public List<CommonDropdownEntity> GetDropDownPermitCallType(string calltype,int userid,int rowadd)
        {
            calltype = "get_" + calltype;
            List<CommonDropdownEntity> dataList= _common.GetList<CommonDropdownEntity>(Connection.fair_con, "FSM_DropDown_Common_Select", calltype,userid.ToString());
            dataList.Add(new CommonDropdownEntity() { value = 0, label = "", smv = 0, masterid = 1, itemid = 0 });
            dataList = rowadd == 0 ? dataList.Where(s => s.value != 0).ToList() : dataList;
            dataList = dataList.OrderBy(o => o.value).ToList();
            return dataList;
        }
        #endregion


        #region User
        public List<sec_userinfosEntity> GetDropDownUser(string any)
        {
            return _common.Select_Data_List<sec_userinfosEntity>("DropDown_Select_Common", "get_all_user", any);
        }
        #endregion

        #region get_user_delete_permission
        public List<menu_submenu_menuactionEntity> get_user_delete_permission(string userid, string url)
        {
            var x = _common.Select_Data_List<menu_submenu_menuactionEntity>("SEC_SA_User_MenuPermissionUser_Wise", "get_delete_by_userid_permission", userid, url);
            return x;
        }
        #endregion
        #region Menu
        public List<sec_sa_menuEntity> GetDropDownMenu()
        {
            return _common.Select_Data_List<sec_sa_menuEntity>("DropDown_Select_Common", "get_all_menu");
        }
        #endregion
        #region MenuPosition
        public List<sec_sa_menupositionEntity> GetDropDownPosition()
        {
            return _common.Select_Data_List<sec_sa_menupositionEntity>("DropDown_Select_Common", "get_menu_action_position");
        }
        #endregion
        #region UserType
        public List<CommonDropdownEntity> GetDropDownUserType()
        {
            return _common.Select_Data_List<CommonDropdownEntity>("DropDown_Select_Common", "get_user_type");
        }
        #endregion
     
        
        


        #region Fair Shop Management
        public List<CommonDropdownEntity> GetDropDownFSMCalculatedOperator()
        {
            return _common.CalculatedOperator();
        }
        public List<CommonDropdownEntity> GetDropDownFSMStockInventoryType()
        {
            return _common.StockInventoryType();
        }
        public List<CommonDropdownEntity> GetDropDownDebitOrCredit(int id)
        {
            return id == 2 ? _common.InputPemissionCRDR() : id == 1 ? _common.CheckingAmountCRDR() : _common.DebitOrCredit();
        }
        public List<CommonDropdownEntity> GetDropDownDiscountTypeMode()
        {
            return _common.DiscountTypeMode();
        }
        public List<CommonDropdownEntity> GetDropDownTransactionTypeMode()
        {
            return _common.TransactionTypeMode();
        }
        
        public List<CommonDropdownEntity> GetDropDownRequisitionTypeMode()
        {
            return _common.RequisitionTypeMode();
        }

        #region Setup
        public List<CommonDropdownEntity> GetDropDownFSMMesurementUnit()
        {
            List<CommonDropdownEntity> dataList = new List<CommonDropdownEntity>();
            dataList.Add(new CommonDropdownEntity { value = 0, label = "", valueString = "" });
            dataList.AddRange(_common.GetList<CommonDropdownEntity>(Connection.fair_con, "FSM_DropDown_Common_Select", "get_fsm_mesurementunit"));
            return dataList;
        }
        public List<CommonDropdownEntity> GetDropDownFSMBrand()
        {
            List<CommonDropdownEntity> dataList = new List<CommonDropdownEntity>();
            dataList.Add(new CommonDropdownEntity { value = 0, label = "", valueString = "" });
            dataList.AddRange(_common.GetList<CommonDropdownEntity>(Connection.fair_con, "FSM_DropDown_Common_Select", "get_fsm_brands"));
            return dataList;
        }
        public List<CommonDropdownEntity> GetDropDownFSMItem()
        {
            List<CommonDropdownEntity> dataList = new List<CommonDropdownEntity>();
            dataList.Add(new CommonDropdownEntity { value = 0, label = "", valueString = "" });
            dataList.AddRange(_common.GetList<CommonDropdownEntity>(Connection.fair_con, "FSM_DropDown_Common_Select", "get_fsm_items"));
            return dataList;
        }
        public List<CommonDropdownEntity> GetDropDownFSMHierarchyGroup()
        {
            return _common.GetList<CommonDropdownEntity>(Connection.fair_con, "FSM_DropDown_Common_Select", "get_hierarchy_group");
        }
        public List<CommonDropdownEntity> GetDropDownFSMGroupWiseHierarchy(string id)
        {
            return _common.GetList<CommonDropdownEntity>(Connection.fair_con, "FSM_DropDown_Common_Select", "get_hierarchy_group_wise", id);
        }
        public List<CommonDropdownEntity> GetDropDownFSMLocationMapping()
        {
            List<CommonDropdownEntity> dataList = new List<CommonDropdownEntity>();
            dataList.Add(new CommonDropdownEntity { value = 0, label = "", valueString = "" });
            dataList.AddRange(_common.GetList<CommonDropdownEntity>(Connection.fair_con, "FSM_DropDown_Common_Select", "get_fsm_locationmapping"));
            return dataList;
        }
        public List<CommonDropdownEntity> GetDropDownFSMStore()
        {
            List<CommonDropdownEntity> dataList = new List<CommonDropdownEntity>();
            dataList.Add(new CommonDropdownEntity { value = 0, label = "", valueString = "" });
            dataList.AddRange(_common.GetList<CommonDropdownEntity>(Connection.fair_con, "FSM_DropDown_Common_Select", "get_fsm_Store"));
            return dataList;
        }
        public List<CommonDropdownEntity> GetDropDownFSMAccountHead()
        {
            List<CommonDropdownEntity> dataList = new List<CommonDropdownEntity>();
            dataList.Add(new CommonDropdownEntity { value = 0, label = "", valueString = "" });
            dataList.AddRange(_common.GetList<CommonDropdownEntity>(Connection.fair_con, "FSM_DropDown_Common_Select", "get_fsm_accounthead"));
            return dataList;
        }


        public List<CommonDropdownEntity> GetDropDownFSMTransactionType()
        {
            List<CommonDropdownEntity> dataList = new List<CommonDropdownEntity>();
            dataList.Add(new CommonDropdownEntity { value = 0, label = "", valueString = "" });
            dataList.AddRange(_common.GetList<CommonDropdownEntity>(Connection.fair_con, "FSM_DropDown_Common_Select", "get_fsm_transactiontype"));
            return dataList;
        }

        public List<CommonDropdownEntity> GetDropDownFSMMEmployeeCategory() 
        {
            List<CommonDropdownEntity> dataList = new List<CommonDropdownEntity>();
            dataList.Add(new CommonDropdownEntity { value = 0, label = "", valueString = "" });
            dataList.AddRange(_common.GetList<CommonDropdownEntity>(Connection.fair_con, "FSM_DropDown_Common_Select", "get_employee_category"));
            return dataList;
        }
        public List<CommonDropdownEntity> GetDropDownFSMMtiffinGuestMember() 
        {
            List<CommonDropdownEntity> dataList = new List<CommonDropdownEntity>();
            dataList.Add(new CommonDropdownEntity { value = 0, label = "", valueString = "" });
            dataList.AddRange(_common.GetList<CommonDropdownEntity>(Connection.fair_con, "FSM_DropDown_Common_Select", "get_tiffin_guest"));
            return dataList;
        }

        #endregion

        public List<fsm_item_select_vm> GetFSMCommonDropDownItems(int parentid, int storeid, int locationid,long memberid , int isDirectSale = 0)
        {
            using var dbConn = new SqlConnection(Connection.fair_con);
            DynamicParameters param = new DynamicParameters();
            param.Add("@ParentId", parentid);
            param.Add("@StoreId", storeid);
            param.Add("@LocationId", locationid);
            param.Add("@MemberShipId", memberid);
            param.Add("@IsDirectSale", isDirectSale); 

            //List<fsm_item_select_vm> dataList = 
            return dbConn.QueryAsync<fsm_item_select_vm>("FSM_Store_Wise_Item_List", param, commandType: CommandType.StoredProcedure).Result.ToList();
           // return dataList;
        }
        public List<fsm_item_select_vm> GetFSMCommonSelectByHierarchy(string callType, int parentid, int storeid, int locationid,int salesRateYesNo)
        {
            return _common.GetFSMCommonSelectByHierarchy(callType, parentid, storeid, locationid, salesRateYesNo);
        }
        public List<fsm_item_select_vm> GetFSMCommonSelectForApps(int storeid, int locationid, long memberid,int itemgroupid)
        {
            try
            {
                List<fsm_item_select_vm> dataList = new List<fsm_item_select_vm>();
                using var dbConn = new SqlConnection(Connection.fair_con);
                DynamicParameters param = new DynamicParameters();
                param.Add("@StoreId", storeid);
                param.Add("@LocationId", locationid);
                param.Add("@MemberShipId", memberid);
                param.Add("@ItemGroupId", itemgroupid);

                dataList= dbConn.QueryAsync<fsm_item_select_vm>("FSM_Item_With_Qty_Rate_For_Apps_Select", 
                    param, commandType: CommandType.StoredProcedure).Result.ToList();
                return dataList;
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
        }

        public async Task<List<fsm_item_select_vm>> GetItemByMemberId(int storeid, int locationid, long memberid, int itemgroupid)
        {
            List<SqlParameter> parameterList = new List<SqlParameter>();
            parameterList.Add(new SqlParameter("@StoreId", storeid));
            parameterList.Add(new SqlParameter("@LocationId", locationid));
            parameterList.Add(new SqlParameter("@MemberShipId", memberid));
            parameterList.Add(new SqlParameter("@ItemGroupId", itemgroupid));

            SqlParameter[] parameters = parameterList.ToArray();
            var list = await _datamanager.ReturnListBySP<fsm_item_select_vm>(_datamanager.GetFairCon(), "FSM_Item_With_Qty_Rate_For_Apps_Select", parameters);
            return new(list);
        }


        public List<CommonDropdownEntity> GetFSMDropDownYear(int year)
        {
            return _common.YearList(year);
        }
        public List<CommonDropdownEntity> GetFSMDropDownMonth()
        {
            return _common.MonthList();
        }


        #endregion

        #region GetAccountHead  
        public async Task<List<fsm_bs_accounthead_dropdown>> GetFSMDropDownAccountHead(int param1)
        {
            try
            {
                using var dbConn = new SqlConnection(Connection.fair_con);
            DynamicParameters param = new DynamicParameters();
            param.Add("@VoucherTypeId", param1);

            List<fsm_bs_accounthead_dropdown> dataList = dbConn.QueryAsync<fsm_bs_accounthead_dropdown>("FSM_DropDown_AccountHead_Select",
                param, commandType: CommandType.StoredProcedure).Result.ToList();
            dataList.Add(new fsm_bs_accounthead_dropdown() { value = 0, label = "" });
            return dataList;
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
        }

        #endregion

        #region
        private int LoadDashboardCardData = 1,
            LoadFPCBenefit = 2,
            LoadItemStock = 3,
            LoadCurrentOrder = 4,
            LoadItemTransaction = 5,
            LoadItemTransactionDetails = 6,
            LoadUnpaidPayroll = 7,
            LoadTop100Beneficiary  = 8 ,
			LoadBeneficiaryDetails  = 9,
            LoadOrderCollectionByUser  = 10,
			LoadOrderList =11,
            LoadInvoiceTotalForCharts = 12;
        private async Task<List<Dictionary<string, string>>> GetDashboardData(int LoadOption,string fromDate ="", string ToDate = "", int Year = 0,int Month = 0, int StoreId = 0,int itemId = 0, string TransactionTypeIds ="", string EmpCode ="", int userId= 0 )
        {
       
            List<SqlParameter> parameterList = new List<SqlParameter>();
            parameterList.Add(new SqlParameter("@LoadOption", LoadOption));
            parameterList.Add(new SqlParameter("@fromDate", fromDate));
            parameterList.Add(new SqlParameter("@ToDate", ToDate));
            parameterList.Add(new SqlParameter("@Year", Year));
            parameterList.Add(new SqlParameter("@Month", Month));
            parameterList.Add(new SqlParameter("@StoreId", StoreId));
            parameterList.Add(new SqlParameter("@ItemId", itemId));
            parameterList.Add(new SqlParameter("@EmpCode", EmpCode));
            parameterList.Add(new SqlParameter("@UserId", userId));
            parameterList.Add(new SqlParameter("@TransactionTypeIds", TransactionTypeIds));

            SqlParameter[] parameters = parameterList.ToArray();
            var lst = await _datamanager.ReturnDictionaryListBySP(_datamanager.GetFairCon(), @"FSM_Dashboard_Select", parameters);
            return new(lst);
        }

        public async Task<Dictionary<string, string>> GetDashboardCardData()
        {
            Dictionary<string, string> obj = new Dictionary<string, string>();
            var lst = await GetDashboardData(LoadDashboardCardData, "", "", 0, 0,0); 
            if (lst.Count > 0)
            {
                return lst[0]; 
            }
            return obj ; 
        }

        public async Task<List<Dictionary<string, string>>> GetSalesBenefitSummary(int Year, int StoreId) 
        {
            var lst = await GetDashboardData(LoadFPCBenefit,"", "", Year,0, StoreId);
            return lst; 
        }
        //192.168.15.17
        public async Task<DataTable> GetSalesBenefitSummaryExcel(int Year, int StoreId)      
        {
            var lst = await GetDashboardData(LoadFPCBenefit, "", "", Year, 0, StoreId);
            var dt = await _datamanager.DictionaryToDataTable(lst);   
            return dt; 
        }

        public async Task<List<Dictionary<string, string>>> GetItemStock( int StoreId)
        {
            var lst = await GetDashboardData(LoadItemStock, "", "", 0, 0, StoreId);
            return lst;
        } 
        public async Task<List<Dictionary<string, string>>> GetCurrentOrder(int StoreId)
        {
            var lst = await GetDashboardData(LoadCurrentOrder, "", "", 0, 0, StoreId);
            return lst;
        }
        public async Task<List<Dictionary<string, string>>> GetItemTransaction(int StoreId , string fromDate, string ToDate)
        {
            var lst = await GetDashboardData(LoadItemTransaction, fromDate, ToDate, 0, 0, StoreId);  
            return lst;
        }

        public async Task<List<Dictionary<string, string>>> GetItemTransactionDetails( string fromDate, string ToDate, int StoreId, int ItemId, string TransactionTypeIds, string EmpCode) 
        {
            var lst = await GetDashboardData(LoadItemTransactionDetails, fromDate, ToDate, 0, 0, StoreId, ItemId, TransactionTypeIds, EmpCode );
            return lst;
        }

        public async Task<List<Dictionary<string, string>>> GetUnpaidPayroll() 
        {
            var lst = await GetDashboardData(LoadUnpaidPayroll, "", "", 0, 0, 0);
            return lst;
        }
        public async Task<List<Dictionary<string, string>>> GetTop100Beneficiary(string fromDate, string ToDate, int topPerson, string empCode)
        {
            var lst = await GetDashboardData(LoadTop100Beneficiary, fromDate, ToDate, 0, 0, 0, topPerson, "", empCode);  
            return lst;
        }

        public async Task<List<Dictionary<string, string>>> GetBeneficiaryDetails(string fromDate, string ToDate, string EmpCode)
        {
            var lst = await GetDashboardData(LoadBeneficiaryDetails, fromDate, ToDate, 0, 0, 0, 0,"", EmpCode); 
            return lst;
        }
        // GetOrdercollection 
        public async Task<List<Dictionary<string, string>>> GetOrderCollection(string fromDate, string ToDate)
        {
            var lst = await GetDashboardData(LoadOrderCollectionByUser, fromDate, ToDate, 0, 0, 0, 0, "", ""); 
            return lst;
        }
        public async Task<List<Dictionary<string, string>>> GetOrderListUserWise(string fromDate, string ToDate, int userid) 
        {
            var lst = await GetDashboardData(LoadOrderList, fromDate, ToDate, 0, 0, 0, 0, "", "", userid); 
            return lst;
        }
        public async Task<List<Dictionary<string, string>>> GetInvoiceTotalForCharts(string fromDate, string ToDate, int storeId  = 0)
        {
            var lst = await GetDashboardData(LoadInvoiceTotalForCharts, fromDate, ToDate, 0, 0, storeId, 0, "", ""); 
            return lst;
        }
        public async Task<string> GetProductImage(string code)
        {

            ///*http://192.168.15.5:98/uploadFiles/ProductImage/0003.JPG*/

            string imageUrl = $"http://192.168.15.5:98/uploadFiles/ProductImage/{code}.JPG";
            var Image = string.Empty;
            using (HttpClient client = new HttpClient())
            {
                HttpResponseMessage headResponse = await client.SendAsync(new HttpRequestMessage(HttpMethod.Head, imageUrl));
                if (headResponse.IsSuccessStatusCode)
                {
                    byte[] imageBytes = await client.GetByteArrayAsync(imageUrl);
                    string base64Image = Convert.ToBase64String(imageBytes);
                    Image = base64Image;
                }
            }
            return Image;
        }

        public async Task<List<fsm_item_select_vm>> GetDateWiseSalesRateByMember_bulk(List<int> itemidList, long memberid)
        {
            string concatenatedString = String.Join(",", itemidList);
            List<SqlParameter> parameterList = new List<SqlParameter>();
            parameterList.Add(new SqlParameter("@ItemId", concatenatedString));
            parameterList.Add(new SqlParameter("@StoreId", 3));
            parameterList.Add(new SqlParameter("@MemberShipId", memberid));
            parameterList.Add(new SqlParameter("@LimitId", 1)); 

            SqlParameter[] parameters = parameterList.ToArray();
            var list = await _datamanager.ReturnListBySP<fsm_item_select_vm>(_datamanager.GetFairCon(), "FSM_SalesRate_With_Quantity_By_Req_bulk", parameters);
            return new(list);
        } 

        public async Task<ResultObject> SaveInvoiceList(transaction_vm obj)  
        {
            Input_Output_Vm timeMessage = await getAvailableTime(obj.memberid, "");


            ResultObject objResult = new ResultObject() { MessageList = "[]" };

            if (timeMessage.id == 0 && !(new[] { 3, 4 }.Contains(obj.orderfrom)))
            {
                objResult.Message = timeMessage.result;
                objResult.ResultID = "-1";
                return objResult;
            }  


            var data = await _datamanager.ListToDataTable(obj.DataList);  
            List<SqlParameter> parameterList = new List<SqlParameter>();
            parameterList.Add(new SqlParameter("@Id", obj.id));
            parameterList.Add(new SqlParameter("@MemberShipId", obj.memberid));
            parameterList.Add(new SqlParameter("@Mobilenumber", obj.mobilenumber));
            parameterList.Add(new SqlParameter("@Address", obj.address));
            parameterList.Add(new SqlParameter("@PaymentMode", obj.paymentmode));
            parameterList.Add(new SqlParameter("@orderFrom", obj.orderfrom)); 
            parameterList.Add(new SqlParameter("@Type_FSM_TRN_transaction_details", await _datamanager.ListToDataTable(obj.DataList)));
            parameterList.Add(new SqlParameter("@Comments", obj.comments)); 
            parameterList.Add(new SqlParameter("@SSOGNO", obj.ssogno));
            parameterList.Add(new SqlParameter("@StoreId", obj.storeid));
            parameterList.Add(new SqlParameter("@LocationId", obj.locationid));
            parameterList.Add(new SqlParameter("@OtpReferId", obj.otpreferid));
    
            //Common Security
            if (obj.userid > 0)
                parameterList.Add(new SqlParameter("@UserId", obj.userid));
            if (obj.adloginid.HasValue)
             parameterList.Add(new SqlParameter("@ADLoginId", obj.adloginid));
            parameterList.Add(new SqlParameter("@IdentityValue", SqlDbType.BigInt, 20, ParameterDirection.Output, false, 0, 0, "", DataRowVersion.Default, null));
            parameterList.Add(new SqlParameter("@ErrNo", SqlDbType.Int, 20, ParameterDirection.Output, false, 0, 0, "", DataRowVersion.Default, null));
            parameterList.Add(new SqlParameter  { ParameterName = "@Messageresult", SqlDbType = SqlDbType.NVarChar, Size = -1,  Direction = ParameterDirection.Output });

            SqlParameter[] parameters = parameterList.ToArray();
            objResult = await _datamanager.SaveDataBySPWithMessage(_datamanager.GetFairCon(), @"FSM_TRN_Transaction_Sales_Insert_Apps", parameters);
            return (objResult);
        } 

        private async Task<Input_Output_Vm> getAvailableTime(long membershipId, string? mobileNumber)
        {
            List<SqlParameter> parameterList = new List<SqlParameter>();
            parameterList.Add(new SqlParameter("@MembershipId", membershipId));
            parameterList.Add(new SqlParameter("@mobileNumber", mobileNumber));
            SqlParameter[] parameters = parameterList.ToArray();
            var result = (await _datamanager.ReturnListBySP<Input_Output_Vm>(_datamanager.GetFairCon(), @"FSM_TRN_Check_Available_OrderTime", parameters)).FirstOrDefault();
            return result;
        }
        #endregion

        public async Task<Input_Output_Vm> OrderAvailableTime(long memberid) 
        {
            Input_Output_Vm timeMessage = await getAvailableTime(memberid,"");
            return (timeMessage);
        }

    
        public async Task<List<Dictionary<string, string>>> GetInventoryCommonData(int LoadOption = 0,string param1 ="", string param2 ="", string param3 ="")
        {

            List<SqlParameter> parameterList = new List<SqlParameter>();
            parameterList.Add(new SqlParameter("@LoadOption", LoadOption));
            parameterList.Add(new SqlParameter("@param1", param1));
            parameterList.Add(new SqlParameter("@param2", param2));
            parameterList.Add(new SqlParameter("@param3", param3)); 

            SqlParameter[] parameters = parameterList.ToArray();
            var lst = await _datamanager.ReturnDictionaryListBySP(_datamanager.GetFairCon(), @"sp_get_Inventory_Common_data", parameters);
            return new(lst);
        }

        public async Task<Input_Output_Vm> ExcuteAllSmokeProc()  
        { 
            List<SqlParameter> parameterList = new List<SqlParameter>();
            SqlParameter[] parameters = parameterList.ToArray();
            var result = (await _datamanager.ReturnListBySP<Input_Output_Vm>(_datamanager.GetFairCon(), @"sp_Execute_All_Smoking_Proc", parameters)).FirstOrDefault(); 
            return result;
        }


    }
}
