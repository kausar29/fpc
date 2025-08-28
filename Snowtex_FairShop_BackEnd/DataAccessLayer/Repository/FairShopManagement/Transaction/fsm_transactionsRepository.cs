using BusinessDataModel.Entities;
using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.Entities.FairShopManagement.Mail;
using BusinessDataModel.EntityBase;
using DAL.Common;
using Dapper;
using DocumentFormat.OpenXml.Office2019.Presentation;
using DocumentFormat.OpenXml.Spreadsheet;
using Newtonsoft.Json;
using RepositoryLayer.DBConnection;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Net.Http;
using System.Reflection;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.FairShopManagement.Transaction
{
    public class fsm_transactionsRepository : Ifsm_transactionsRepository
    {
        readonly CommonDataService _common = new CommonDataService();
        private double _lockHours = 23.59;
        private static  string _lockMgs = "Your order is available from 10:00 PM to  07:30 AM!! AND 12:00PM To 14:00PM";


        private readonly ConnectionManager _connectionManager;
        private readonly IDataManager _dataManager; 

        public fsm_transactionsRepository(ConnectionManager connectionManager, IDataManager  dataManager)
        {
            _connectionManager = connectionManager;
            _dataManager = dataManager; 
        }
        #region FillParameter
        private void FillParameter(transaction_vm _dataValue, DynamicParameters param)
        {

       

            param.Add("@Id", _dataValue.id);
            param.Add("@TransactionType", _dataValue.transactiontype);
            param.Add("@RequisitionType", _dataValue.requistiontype);
            param.Add("@TransactionDate", _dataValue.transactiondate.HasValue ? _dataValue.transactiondate.Value.Date : "");
            param.Add("@MemberShipId", _dataValue.memberid);
            param.Add("@PaymentMode", _dataValue.paymentmode);
            param.Add("@MobileNumber", _dataValue.mobilenumber);
            param.Add("@Address", _dataValue.address);

            param.Add("@TotalAmount", _dataValue.totalamount);
            param.Add("@PaidAmount", _dataValue.paidamount);
            param.Add("@DueAmount", _dataValue.dueamount);
            param.Add("@DiscountAmount", _dataValue.discountamount);
            param.Add("@ItemGroupId", _dataValue.itemgroupid);

            param.Add("@Comments", _dataValue.comments);
            param.Add("@SSOGNO", _dataValue.ssogno);
            param.Add("@DeliveryDate", _dataValue.completed == 1 ? DateTime.Now : null);
            param.Add("@Completed", _dataValue.completed);
            // param.Add("@Active", _dataValue.active);
            if (_dataValue.id == 0)
                param.Add("@OtpReferId", _dataValue.otpreferid ?? 0);

            
            var data = ListToDataTable(_dataValue.DataList);
            param.Add("@Type_FSM_TRN_transaction_details", data.AsTableValuedParameter("dbo.Type_FSM_TRN_transaction_details"));
          
           // param.Add("@ItemIdList", _dataValue.DataList.Count() == 0 ? "" : _common.SetIntJoin(_dataValue.DataList.Select(s => s.itemid).ToList()));
            param.Add("@StoreId", _dataValue.storeid);
            param.Add("@LocationId", _dataValue.locationid);

            //Common Security
            if (_dataValue.userid > 0)
                param.Add("@UserId", _dataValue.userid);
            if (_dataValue.adloginid.HasValue)
                param.Add("@ADLoginId", _dataValue.adloginid);
        }

        private void FillReturnParameter(transaction_vm _dataValue, DynamicParameters param)
        {
            param.Add("@Id", 0);
            param.Add("@ReferId", _dataValue.id);
            param.Add("@TransactionDate", _dataValue.transactiondate.HasValue ? _dataValue.transactiondate : "");
            param.Add("@RequisitionType", _dataValue.requistiontype);
            param.Add("@MemberShipId", _dataValue.memberid);
            param.Add("@PaymentMode", _dataValue.paymentmode);
            param.Add("@MobileNumber", _dataValue.mobilenumber);
            param.Add("@Address", _dataValue.address);
            param.Add("@TotalAmount", _dataValue.totalamount);
            param.Add("@PaidAmount", _dataValue.paidamount);
            param.Add("@DueAmount", _dataValue.dueamount);
            param.Add("@DiscountAmount", _dataValue.discountamount);
            param.Add("@Comments", _dataValue.id);
            param.Add("@SSOGNO", _dataValue.ssogno);
            param.Add("@StoreId", _dataValue.storeid);

            var data = ListToDataTable(_dataValue.DataList);
            param.Add("@Type_FSM_TRN_transaction_details", data.AsTableValuedParameter("dbo.Type_FSM_TRN_transaction_details"));
           
            //Common Security
            if (_dataValue.userid > 0)
                param.Add("@UserId", _dataValue.userid);
            if (_dataValue.adloginid.HasValue)
                param.Add("@ADLoginId", _dataValue.adloginid);
        }
        #endregion

        #region Private Function

        private async Task<transaction_vm> InsertMemberShipFunction(transaction_vm _dataValue)
        {
            DynamicParameters paramMember = new DynamicParameters();
            paramMember.Add("@MemberShipNo", _dataValue.membershipno);
            paramMember.Add("@MemberName", _dataValue.membername);
            paramMember.Add("@MobileNumber", _dataValue.mobilenumber);
            paramMember.Add("@UserId", _dataValue.userid);
            paramMember.Add("@MemberCardNumber", "");
            paramMember.Add("@Address", _dataValue.address);
            //paramMember.Add("@CompanyId", 0);

            // Execute stored procedure to insert membership
            using (var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con))
            {
                await con.OpenAsync();
                fsm_member_info returnSms = await con.QuerySingleOrDefaultAsync<fsm_member_info>(
                "FSM_ACC_Account_Insert", paramMember, commandType: CommandType.StoredProcedure);

                // Ensure returnSms is not null
                returnSms ??= new fsm_member_info();

                // Update _dataValue with returned membership details
                _dataValue.memberid = returnSms.id;
                _dataValue.membershipno = returnSms.membershipno;
                _dataValue.membername = !string.IsNullOrEmpty(returnSms.membername) && string.IsNullOrEmpty(_dataValue.membername)
                                         ? returnSms.membername : _dataValue.membername;
                _dataValue.address = !string.IsNullOrEmpty(returnSms.address) && string.IsNullOrEmpty(_dataValue.address)
                                     ? returnSms.address : _dataValue.address;
                _dataValue.memberbalance = returnSms.balance;
                _dataValue.membertype = returnSms.membertype;

                return _dataValue;
            }
        }

        //private transaction_vm InsertMemberShipFunction(transaction_vm _dataValue)
        //{
        //    using var con = new SqlConnection(Connection.fair_con);
        //    DynamicParameters paramMember = new DynamicParameters();
        //    paramMember.Add("@MemberShipNo", _dataValue.membershipno);
        //    paramMember.Add("@MemberName", _dataValue.membername);
        //    paramMember.Add("@MobileNumber", _dataValue.mobilenumber);
        //    paramMember.Add("@UserId", _dataValue.userid);
        //    paramMember.Add("@MemberCardNumber", "");
        //    paramMember.Add("@Address", _dataValue.address);
        //    fsm_member_info returnSms = con.Query<fsm_member_info>("FSM_ACC_Account_Insert", paramMember, commandType: CommandType.StoredProcedure).SingleOrDefault();
        //    returnSms = returnSms ?? new fsm_member_info();
        //    _dataValue.memberid = returnSms.id;
        //    _dataValue.membershipno = returnSms.membershipno;
        //    _dataValue.membername = !string.IsNullOrEmpty(returnSms.membername) && string.IsNullOrEmpty(_dataValue.membername) ? returnSms.membername : _dataValue.membername;
        //    _dataValue.address = !string.IsNullOrEmpty(returnSms.address) && string.IsNullOrEmpty(_dataValue.address) ? returnSms.address : _dataValue.address;
        //    _dataValue.memberbalance = returnSms.balance;
        //    _dataValue.membertype = returnSms.membertype;
        //    return _dataValue;
        //}
        private void InsertInventoryFunction(fsm_approval_status_changed invoiceinfoVm, DynamicParameters param)
        {
            using var _con_Inv = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con);
            param.Add("@Id", invoiceinfoVm.id);
            param.Add("@UserId", invoiceinfoVm.userid);

            List<FSM_TRN_InventoryData> itemList = invoiceinfoVm.completed == 1 ? _con_Inv.QueryAsync<FSM_TRN_InventoryData>("FSM_TRN_Transaction_Go_To_Inventory",
                                                            param, commandType: CommandType.StoredProcedure).Result.ToList() : new List<FSM_TRN_InventoryData>();
            itemList = itemList ?? new List<FSM_TRN_InventoryData>();
            if (itemList.Count() > 0)
            {
                string json = JsonConvert.SerializeObject(new { Table = itemList });
                DataSet set = JsonConvert.DeserializeObject<DataSet>(json);

                using (SqlBulkCopy sqlBulkCopy = new SqlBulkCopy(_con_Inv))
                {
                    //Set the database table name
                    sqlBulkCopy.DestinationTableName = "dbo.FSM_TRN_InventoryDatas";
                    // write mapping , the left is your AbstractTcItem's property , the right is the column name of your sql table
                    sqlBulkCopy.ColumnMappings.Add("RequisitionId", "RequisitionId");
                    sqlBulkCopy.ColumnMappings.Add("MemberShipId", "MemberShipId");
                    sqlBulkCopy.ColumnMappings.Add("ItemId", "ItemId");
                    sqlBulkCopy.ColumnMappings.Add("StoreId", "StoreId");
                    sqlBulkCopy.ColumnMappings.Add("LocationMappingId", "LocationMappingId");
                    sqlBulkCopy.ColumnMappings.Add("TransactionDate", "TransactionDate");
                    sqlBulkCopy.ColumnMappings.Add("IsOpening", "IsOpening");
                    sqlBulkCopy.ColumnMappings.Add("TransactionTypeId", "TransactionTypeId");
                    sqlBulkCopy.ColumnMappings.Add("Quantity", "Quantity");
                    sqlBulkCopy.ColumnMappings.Add("Rate", "Rate");
                    sqlBulkCopy.ColumnMappings.Add("LocalRate", "LocalRate");

                    sqlBulkCopy.ColumnMappings.Add("Active", "Active");
                    sqlBulkCopy.ColumnMappings.Add("CreatedBy", "CreatedBy");
                    sqlBulkCopy.ColumnMappings.Add("CreatedOn", "CreatedOn");
                    sqlBulkCopy.ColumnMappings.Add("SsOgNo", "SsOgNo");
                    _con_Inv.Open();

                    sqlBulkCopy.WriteToServer(set.Tables[0]);
                    _con_Inv.Close();
                }
            }
        }
        #endregion

        #region Sales Rate And Transaction Function
        public async Task<fsm_item_select_vm> GetDateWiseSalesRateOnlyPOS(int itemid, int storeid, int locationid)
        {
           
            DynamicParameters param = new DynamicParameters();
            param.Add("@ItemId", itemid);
            param.Add("@StoreId", storeid);
            param.Add("@LocationId", locationid);
            //param.Add("@EffectiveDate", "");
            param.Add("@LimitId", 1);
            using (var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con)){
                await con.OpenAsync();
                fsm_item_select_vm salesRateVm = await con.QuerySingleOrDefaultAsync<fsm_item_select_vm>("FSM_SalesRate_With_Quantity_By_POS",
                                                                                param,
                                                                                commandType: CommandType.StoredProcedure);
                salesRateVm = salesRateVm ?? new fsm_item_select_vm();
                return salesRateVm;
            }
        }
        public async Task<fsm_item_select_vm> GetDateWiseSalesRateByMember(int itemid, int storeid, long memberid)
        {

            DynamicParameters param = new DynamicParameters();
            param.Add("@ItemId", itemid);
            param.Add("@StoreId", storeid);
           // param.Add("@EffectiveDate", "");
            param.Add("@MemberShipId", memberid);
            param.Add("@LimitId", 1);

            using (var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con))
            {
                fsm_item_select_vm salesRateVm = await con.QuerySingleOrDefaultAsync<fsm_item_select_vm>("FSM_SalesRate_With_Quantity_By_Req",
                                                                                    param,
                                                                                    commandType: CommandType.StoredProcedure);
                salesRateVm = salesRateVm ?? new fsm_item_select_vm();
                return salesRateVm;
            }
        }

     
        public async Task<List<CommonDropdownEntity>> GetLocationTrackingByRack(int id)
        {
            List<CommonDropdownEntity> dataList = new List<CommonDropdownEntity>();
            DynamicParameters param = new DynamicParameters();
            param.Add("@Id", id);
            using (var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con))
            {
                var data = (await con.QueryAsync<CommonDropdownEntity>("FSM_TRN_Location_Tracking_Select", param, commandType: CommandType.StoredProcedure)).ToList();
                data.Add(new CommonDropdownEntity() { value = 0, label = "" });
                return dataList = data.OrderBy(o => o.value).ToList();
            }
        }

        public async Task<int> GetTransaction_Checking_ByMember(long id, int itemGroupId, int requisitionType, DateTime? transactionDate)
        {
            int chekYesNo = 1;
            if (id > 0)
            {
                try
                {
                    using (var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con))
                    {
                        await con.OpenAsync();
                        DynamicParameters param = new DynamicParameters();
                        param.Add("@RequisitionType", requisitionType);
                        param.Add("@TransactionDate", transactionDate==null?"":transactionDate.Value);
                        param.Add("@MemberShipId", id);
                        param.Add("@ItemGroupId", itemGroupId);

                        chekYesNo = await con.QuerySingleOrDefaultAsync<int>("FSM_TRN_Transaction_Checking_ByMember",
                                            param,
                                            commandType: CommandType.StoredProcedure);
                    };
                }
                catch (Exception ex)
                {
                    //chekYesNo = 1;
                   // throw;
                }
            }
            return chekYesNo;
        }
        #endregion

        #region MemberShip Information
        public async Task<fsm_member_info> GetMemberShipInformation(string id, int userId, int punchcardno)
        {
            fsm_member_info returnSms = new fsm_member_info();
            try
            {
           
                using (var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con))
                {
                   
                    await con.OpenAsync();
                    DynamicParameters param = new DynamicParameters();
                    param.Add("@MemberShipNo", punchcardno == 0 ? id == "0" ? "" : id : "");
                    param.Add("@MobileNumber", "");
                    param.Add("@UserId", userId);
                    param.Add("@PunchCardNo", punchcardno == 0 ? "" : _common.HexaDecimalToDecimal(id));

                    returnSms = await con.QuerySingleOrDefaultAsync<fsm_member_info>("FSM_TRN_EmployeeInfo_Select", param, commandType: CommandType.StoredProcedure);
                    returnSms = returnSms ?? new fsm_member_info();
                };
            }
            catch (Exception ex)
            {
                returnSms = new fsm_member_info();
                //throw;
            }
            return returnSms;
        }
        #endregion
        #region Set Add to Cart By Scanner
        public async Task<transaction_details_vm> GetAddToCartByScanner(fsm_item_select_vm itemVm, int storeid, int locationid)
        {
            DynamicParameters param = new DynamicParameters();
            param.Add("@ItemId", itemVm.value);
            param.Add("@StoreId", storeid);
            param.Add("@LocationId", locationid);
            param.Add("@LimitId", 1);
            //param.Add("@EffectiveDate", effectivedate == null ? "" : effectivedate);
            // param.Add("@DirectSale", directSale);
            //param.Add("@CheckNo", checkNo);

            using (var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con))
            {
                fsm_item_select_vm salesRateVm =await con.QuerySingleOrDefaultAsync<fsm_item_select_vm>
                    ("FSM_SalesRate_With_Quantity_By_POS", param, commandType: CommandType.StoredProcedure);
                salesRateVm = salesRateVm ?? new fsm_item_select_vm();

                return new transaction_details_vm()
                {
                    id = itemVm.id,
                    itemid = itemVm.value,
                    barcode = itemVm.barcode,
                    itemname = itemVm.label,
                    quantity = salesRateVm.quantity >= 1 ? 1 : 0,
                    itemdescription = salesRateVm.discount == 0 ? itemVm.label : $"{itemVm.label} - {salesRateVm.description}",
                    weightremarks = $"{itemVm.weight} {itemVm.description}",
                    weight = itemVm.weight,
                    salerate = salesRateVm.rate,
                    localrate = salesRateVm.localrate,
                    discount = salesRateVm.discount,
                    discountamount = salesRateVm.discount,
                    amount = salesRateVm.rate - salesRateVm.discount
                };
            }

        }

        #endregion

        #region AddEdit Operation
        public async Task<Input_Output_Vm> AddUpdatePOS(transaction_vm _addDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm() { id = 10 };
            try
            {
                _addDataValue.DataList = _addDataValue.DataList ?? new List<transaction_details_vm>();
                _addDataValue.memberid = _addDataValue.memberid <= 0 ? 0 : _addDataValue.memberid;
                string tblName = "FSM_TRN_RequisitionOrTransactionDatas";

                if (_addDataValue.DataList.Count() > 0)
                {
                    _addDataValue = _addDataValue.memberid == 0 ? await InsertMemberShipFunction(_addDataValue) : _addDataValue;
                    _addDataValue.totalamount = _addDataValue.DataList.Sum(s => s.quantity * (s.salerate - s.discount));
                    _addDataValue.active = 1;
                    _addDataValue.discountamount = (_addDataValue.totalamount - (int)_addDataValue.totalamount);
                    _addDataValue.totalamount -= _addDataValue.discountamount;
                    _addDataValue.dueamount = _addDataValue.totalamount - _addDataValue.paidamount;
                    _addDataValue.transactiondate = DateTime.Today;


                    using (var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con))
                    {
                        await con.OpenAsync();
                        var param = new DynamicParameters();
                        FillParameter(_addDataValue, param);

                        returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_TRN_Transaction_Sales_Insert",
                                                                param, commandType: CommandType.StoredProcedure);

                        _addDataValue.totalamount = returnSms.balance;
                        long invoiceNo = Convert.ToInt64(returnSms.result);

                        returnSms = await _common.Transaction_Log_Function(_addDataValue.adloginid.Value, tblName, _addDataValue.userid, returnSms.id, returnSms.result, returnSms.id);

                      var   returnSms__Kafka = returnSms.id == 1
                                   && _addDataValue.requistiontype == 1
                                   && _addDataValue.membertype == 1
                                   ? await _common.SingleTransactionForwadKafa(invoiceNo,
                                                                   _addDataValue.payrollid.Value,
                                                                   _addDataValue.transactiontype,
                                                                   _addDataValue.transactiondate.Value,
                                                                   _addDataValue.totalamount,
                                                                   _addDataValue.payrollconnectid.Value,
                                                                   _addDataValue.userid)
                                        : returnSms; 

                        returnSms.referid = invoiceNo;
                    }
                }

            }
            catch (Exception ex)
            {
                returnSms.id = 10;
                returnSms.result = ex.Message;
            }
            return returnSms;
        }

        public async Task< Input_Output_Vm> AddUpdate(transaction_vm _addDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm() { id=10};
            try
            {
                Input_Output_Vm timeMessage = await getAvailableTime(_addDataValue.memberid,"");   
                returnSms.result = _addDataValue.adminyesno == 0 ? timeMessage.result : "";

                //////if (_addDataValue.adminyesno > 0 || (_addDataValue.adminyesno == 0 && DateTime.Now.TimeOfDay.TotalHours <= _lockHours))TimeSettings.IsCurrentTimeWithinRange()
                if (_addDataValue.adminyesno > 0 || (_addDataValue.adminyesno == 0 && timeMessage.id == 1))
                {
                    _addDataValue.DataList = _addDataValue.DataList ?? new List<transaction_details_vm>();
                    _addDataValue.memberid = _addDataValue.memberid <= 0 ? 0 : _addDataValue.memberid;
                    string tblName = "FSM_TRN_RequisitionOrTransactionDatas";

                    if (_addDataValue.DataList.Count() > 0)
                    {
                        _addDataValue = _addDataValue.memberid == 0 ? await InsertMemberShipFunction(_addDataValue) : _addDataValue;
                        _addDataValue.totalamount = _addDataValue.DataList.Sum(s => s.quantity * (s.salerate - s.discount));
                        _addDataValue.active = 1;
                        _addDataValue.discountamount = (_addDataValue.totalamount - (int)_addDataValue.totalamount);
                        _addDataValue.totalamount -= _addDataValue.discountamount;
                        _addDataValue.dueamount = _addDataValue.totalamount - _addDataValue.paidamount;
                        _addDataValue.paidamount = _addDataValue.completed == 1 ? _addDataValue.paidamount : 0;
                        _addDataValue.transactiondate = _addDataValue.id == 0 ? DateTime.Today : _addDataValue.transactiondate;


                        using (var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con))
                        {
                            await con.OpenAsync();
                            var param = new DynamicParameters();
                            FillParameter(_addDataValue, param);
                            if (_addDataValue.id > 0)
                                param.Add("@UpdateType", _addDataValue.completed);

                            returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>(
                         _addDataValue.id > 0 ? "FSM_TRN_Transaction_Sales_Update" : "FSM_TRN_Transaction_Sales_Insert",
                         param, commandType: CommandType.StoredProcedure);

                            _addDataValue.totalamount = returnSms.balance;
                            long invoiceNo = returnSms.id == 1 ? Convert.ToInt64(returnSms.result) : 0;

                            returnSms = await _common.Transaction_Log_Function(_addDataValue.adloginid.Value, tblName, _addDataValue.userid, returnSms.id, returnSms.result, returnSms.id);

                            returnSms = returnSms.id == 1
                                       && _addDataValue.requistiontype == 1
                                       && _addDataValue.membertype == 1
                                       ? await NewDeliveryDone(invoiceNo,
                                                                       _addDataValue.payrollid,
                                                                       _addDataValue.transactiontype,
                                                                       _addDataValue.transactiondate,
                                                                       _addDataValue.totalamount,
                                                                       _addDataValue.payrollconnectid.Value,
                                                                       _addDataValue.userid)
                                            : returnSms;

                            returnSms.referid = invoiceNo;
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                returnSms.id = 10;
                returnSms.result = ex.Message;
            }
            return returnSms;
        }

        private async Task<Input_Output_Vm> getAvailableTime(long membershipId, string? mobileNumber)
        {
            List<SqlParameter> parameterList = new List<SqlParameter>();
            parameterList.Add(new SqlParameter("@MembershipId", membershipId));
            parameterList.Add(new SqlParameter("@mobileNumber", mobileNumber));
            SqlParameter[] parameters = parameterList.ToArray();
            var result = (await _dataManager.ReturnListBySP<Input_Output_Vm>(_dataManager.GetFairCon(), @"FSM_TRN_Check_Available_OrderTime", parameters)).FirstOrDefault(); 
            return result;
        }




        #endregion
        #region Processing Cost Operation
        public async Task<List<transaction_details_vm>> GetProcessingCost(long id)
        {
            List<transaction_details_vm> dataList = new List<transaction_details_vm>();
            try
            {

                DynamicParameters param = new DynamicParameters();
                param.Add("@Id", id);

               

                using (var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con))
                {
                    await con.OpenAsync();
                    var result = await con.QueryAsync<transaction_details_vm>("FSM_TRN_Transaction_Single_ProcessingCost_Select",
                                        param, commandType: CommandType.StoredProcedure);
                    dataList = result.ToList();
                }
            }
            catch (Exception ex)
            {
                dataList = new List<transaction_details_vm>();
                //throw;
            }
            return dataList;
        }
        public async Task<Input_Output_Vm> PostProcessingCostSave(transaction_vm _addDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                    _addDataValue.DataList = _addDataValue.DataList ?? new List<transaction_details_vm>();
                   
                    string tblName = "FSM_TRN_RequisitionOrTransactionDatas";

                if (_addDataValue.id > 0 && _addDataValue.DataList.Count() > 0)
                {
                    using var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con);
                    var param = new DynamicParameters();
                    param.Add("@Id", _addDataValue.id);
                    DataSet dsProcessingCostDetails = new DataSet("dsProcessingCostDetails");
                    #region Create XML
                    var Detail = new DataTable("tblProcessingCost_Master");
                    Detail.Columns.Add("Id");
                    Detail.Columns.Add("ProcessingCostId");
                    Detail.Columns.Add("CostAmount");
                    Detail.Columns.Add("Quantity");

                    foreach (var x in _addDataValue.DataList)
                    {
                        DataRow row = Detail.NewRow();

                        row["Id"] = x.id;
                        row["ProcessingCostId"] = x.itemid;
                        row["CostAmount"] = x.salerate;
                        row["Quantity"] = x.quantity;

                        Detail.Rows.Add(row);
                    }
                    dsProcessingCostDetails.Tables.Add(Detail);
                    #endregion
                    param.Add("@ProcessingCostList", dsProcessingCostDetails == null ? null : dsProcessingCostDetails.GetXml());

                        param.Add("@UserId", _addDataValue.userid);
                        param.Add("@ADLoginId", _addDataValue.adloginid);

                    returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_TRN_Transaction_Sales_ProcessingCost_Insert",
                            param, commandType: CommandType.StoredProcedure);

                    returnSms =await _common.Transaction_Log_Function(_addDataValue.adloginid.Value, tblName, 
                        _addDataValue.userid, returnSms.id, returnSms.result, returnSms.id);
                }
            }
            catch (Exception ex)
            {
                returnSms.id = 10;
                returnSms.result = ex.Message;
                //throw;
            }
            return returnSms;
        }
        #endregion
        #region Update Delivery Point
        public async Task< Input_Output_Vm> DeliveryPointUpdate(transaction_vm locationUpdateVm)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                locationUpdateVm.DataList = locationUpdateVm.DataList ?? new List<transaction_details_vm>();
                string tblName = "FSM_TRN_RequisitionOrTransactionDatas";

                using var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con);
                var param = new DynamicParameters();

                param.Add("@Id", locationUpdateVm.id);
                param.Add("@LocationId", locationUpdateVm.locationid);
                param.Add("@UserId", locationUpdateVm.userid);

                returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_TRN_Location_Mapping_Update",
                                param, commandType: CommandType.StoredProcedure);
                returnSms =await _common.Transaction_Log_Function(locationUpdateVm.adloginid.Value, tblName, locationUpdateVm.userid, returnSms.id, returnSms.result, returnSms.id);
                returnSms.result = returnSms.id.ToString();

            }
            catch (Exception ex)
            {
                returnSms.id = 10;
                returnSms.result = ex.Message;
                //throw;
            }
            return returnSms;
        }
        #endregion

        #region Invoice Status Chanaged
        public async Task<Input_Output_Vm> InvoiceStatusChanaged(fsm_approval_status_changed invoiceinfoVm)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                string tblName = "FSM_TRN_RequisitionOrTransactionDatas";

                using var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con);
                var param = new DynamicParameters();

                param.Add("@Id", invoiceinfoVm.id);
                param.Add("@UserId", invoiceinfoVm.userid);

                // InsertInventoryFunction(invoiceinfoVm, param);
                param.Add("@Completed", invoiceinfoVm.completed);
                returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_TRN_Transaction_Status_Changed",
                    param, commandType: CommandType.StoredProcedure);



                if (invoiceinfoVm.completed == 3 && !string.IsNullOrWhiteSpace(returnSms.jesonMessage))
                {
                    var memberInfo = JsonConvert.DeserializeObject<fsm_member_info>(returnSms.jesonMessage);
                    string result = await SendGlobalMessageAsync(new MessageSendModel  { mgsTxt= "আপনার FPC অর্ডারটি রেডি হয়েছে। টোটাল Tk." + memberInfo.balance + ",Invoice:" + memberInfo.membershipno+"" , mobilenumber= memberInfo.mobilenumber, userId ="" });  
                }

                returnSms = await _common.Transaction_Log_Function(invoiceinfoVm.adloginid.Value, tblName, invoiceinfoVm.userid, returnSms.id, returnSms.result, returnSms.id);
                //returnSms.result = returnSms.id.ToString();
            }
            catch (Exception ex)
            {
                returnSms.id = 10;
                returnSms.result = ex.Message;
                //throw;
            }
            return returnSms;
        }
        #endregion

        #region Invoice ReturnAdd Operation
        public async Task<Input_Output_Vm> InvoiceReturnAdd(transaction_vm _dataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {

                _dataValue.DataList = _dataValue.DataList ?? new List<transaction_details_vm>();
                _dataValue.memberid = _dataValue.memberid <= 0 ? 0 : _dataValue.memberid;
                string tblName = "FSM_TRN_RequisitionOrTransactionDatas";
                if (_dataValue.DataList.Count() > 0)
                {
                    _dataValue.totalamount = _dataValue.DataList.Sum(s => s.quantity * (s.salerate - s.discount));
                    _dataValue.active = 1;
                    _dataValue.discountamount = (_dataValue.totalamount - (int)_dataValue.totalamount);
                    _dataValue.totalamount -= _dataValue.discountamount;
                    _dataValue.dueamount = _dataValue.totalamount - _dataValue.paidamount;
                    _dataValue.paidamount = _dataValue.completed == 1 ? _dataValue.paidamount : 0;


                    using var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con);
                    var param = new DynamicParameters();
                    FillReturnParameter(_dataValue, param);

                    returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_TRN_Sales_Return_Insert",
                        param, commandType: CommandType.StoredProcedure);

                    _dataValue.totalamount = returnSms.balance;

                    long invoiceNo = returnSms.id == 1 ? Convert.ToInt64(returnSms.result) : 0;

                    returnSms = await _common.Transaction_Log_Function(_dataValue.adloginid.Value, tblName, _dataValue.userid, returnSms.id, returnSms.result, returnSms.id);


                    returnSms = returnSms.id == 1 ? await NewDeliveryDone(invoiceNo,
                                                       _dataValue.payrollid,
                                                       _dataValue.transactiontype,
                                                        DateTime.Today,
                                                       _dataValue.totalamount,
                                                       _dataValue.payrollconnectid.Value,
                                                       _dataValue.userid)
                        : returnSms;

                    returnSms.referid = invoiceNo;
                }
            
            }
            
            catch (Exception ex)
            {
                returnSms.id = 10;
                returnSms.result = ex.Message;
            }
            return returnSms;
        }
        #endregion

        #region Delivery Point Operation
        public async Task< InvoiceinfoVm> DeliveryPoint(string transactionDate, string memberShipNo, int punchCardno, int userId)
        {
            InvoiceinfoVm returnSms = new InvoiceinfoVm();
            try
            {
              
                DynamicParameters param = new DynamicParameters();
                param.Add("@TransactionDate", transactionDate);
                //param.Add("@MemberShipNo", memberShipNo);
                param.Add("@MemberShipNo", punchCardno == 0 ? memberShipNo : _common.HexaDecimalToDecimal(memberShipNo));
                param.Add("@PunchType", punchCardno);
                param.Add("@UserId", userId);
                using (var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con))
                {
                    var strQuery =await con.QueryMultipleAsync("FSM_TRN_Transaction_Single_ByMemberShipNo_Select", param, commandType: CommandType.StoredProcedure);
                    returnSms = strQuery.Read<InvoiceinfoVm>().FirstOrDefault();
                    returnSms = returnSms ?? new InvoiceinfoVm();
                    returnSms.DataList = returnSms.id == 0 ? returnSms.DataList : strQuery.Read<transaction_details_vm>().ToList();
                    returnSms.DataList = returnSms.DataList ?? new List<transaction_details_vm>();
                }
            }
            catch (Exception ex)
            {
                returnSms = new InvoiceinfoVm();
                //throw;
            }
            return returnSms;
        }
        public async Task<List<InvoiceinfoVm>> DeliveryPointBulk(string memberShipNo, int punchCardno, int userId)
        {
            List<InvoiceinfoVm> returnSms = new List<InvoiceinfoVm>();
            try
            {

                DynamicParameters param = new DynamicParameters();
                //param.Add("@TransactionDate", transactionDate);
                //param.Add("@MemberShipNo", memberShipNo);
                param.Add("@MemberShipNo", punchCardno == 0 ? memberShipNo : _common.HexaDecimalToDecimal(memberShipNo));
                param.Add("@PunchType", punchCardno);
                param.Add("@UserId", userId);
                using (var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con))
                {
                    var strQuery = await con.QueryMultipleAsync("FSM_TRN_Transaction_Bulk_ByMemberShipNo_Select", param, commandType: CommandType.StoredProcedure);
                    returnSms = strQuery.Read<InvoiceinfoVm>().ToList();
                    returnSms = (from a in returnSms ?? new List<InvoiceinfoVm>()
                                 join b in (strQuery.Read<transaction_details_vm>() ?? new List<transaction_details_vm>()).GroupBy(g => g.id).ToList() on a.id equals b.Key
                                 select ResetTransList(a, b.ToList())).ToList();
                }
            }
            catch (Exception ex)
            {
                returnSms = new List<InvoiceinfoVm>();
                //throw;
            }
            return returnSms;
        }
        private InvoiceinfoVm ResetTransList(InvoiceinfoVm x, List<transaction_details_vm> dataList)
        {
            x.DataList = dataList;
            return x;
        }
        public async Task<Input_Output_Vm> NewDeliveryDone(long id, long? payrollId, int transactionType, DateTime? transactionDate, decimal amount, int payrollConnectId, int userid)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm() { id = 10 };
            if (amount != 0)
            {
                await _common.From_FPC_To_Payroll(-1, userid);
                try
                {
                    using var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con);

                    await con.ExecuteAsync(@"update FSM_TRN_RequisitionOrTransactionDatas
                                            set Approval=1,PaidAmount=TotalAmount,DueAmount = 0,
                                                LastModifiedBy = "
                                               + userid
                                        + @",LastModifiedOn=GETDATE(), DeliveryDate = GETDATE()
                                           where Id = " + id);

                    returnSms.id = 1;
                    returnSms.result = "Payment process done !!";
                }
                catch (Exception ex)
                {
                    returnSms.result = ex.Message;
                }
            }
            else
            {
                returnSms.id = 1;
                returnSms.result = "Cash payment has been done !!";
            }

            return returnSms;
        }

        #endregion
        #region GetByID
        public async Task<InvoiceinfoVm> GetByID(long id)
        {
            InvoiceinfoVm returnSms = new InvoiceinfoVm();
            try
            {
               
                DynamicParameters param = new DynamicParameters();
                param.Add("@Id", id);
                using (var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con))
                {
                    var strQuery =await con.QueryMultipleAsync("FSM_TRN_Transaction_Single_Select", param, commandType: CommandType.StoredProcedure);
                    returnSms = strQuery.Read<InvoiceinfoVm>().FirstOrDefault();
                    returnSms = returnSms ?? new InvoiceinfoVm();
                    returnSms.DataList = returnSms.id == 0 ? returnSms.DataList : strQuery.Read<transaction_details_vm>().ToList();
                }
            }
            catch (Exception ex)
            {
                returnSms.DataList = new List<transaction_details_vm>();
                //throw;
            }
            return returnSms;
        }

        #endregion

        #region InvoiceNumber Information
        public async Task<GridEntity<InvoiceinfoVm>> GetAllInvoiceNumber(GridOptions options, string memberId, string fromDate, string toDate, string invoiceNo,
            string transactionType, string requistionType, string memberType, string locationId, string storeId, string compeleted, int typeId)
        {

            invoiceNo = _common.ResetInvoiceNumber(invoiceNo);
            CommonGet<InvoiceinfoVm> obj = new CommonGet<InvoiceinfoVm>();
            try
            {
                string storedProcedureName = typeId switch
                {
                    1 => "FSM_TRN_Inv_Confirmation_Select",
                    //2 => "FSM_TRN_Inv_Delivery_Cash_Select",
                    2 => "FSM_TRN_Inv_Delivery_Location_Maping_Select",
                    3 => "FSM_TRN_Salary_Deduction_Auto_Done_Select",
                    4 => "FSM_TRN_Inv_Packaging_Select",
                    _ => "FSM_TRN_Transaction_Multi_Select"
                };
                var cnstr = _connectionManager.GetFairCon();
                var queryVar = await obj.GetGridDataAnyConStrNotStatic(cnstr, options,
                                                        storedProcedureName,
                                                         "get_grid",
                                                          "id", memberId, fromDate, toDate, invoiceNo,
                                                          transactionType, requistionType, memberType, locationId,
                                                          storeId, compeleted);


                //GridEntity<InvoiceinfoVm> queryVar = await CommonGet<InvoiceinfoVm>.GetGridDataAnyConStr(Connection.fair_con, options,
                //    typeId == 1 ? "FSM_TRN_Inv_Confirmation_Select"
                //                : typeId == 2 ? "FSM_TRN_Inv_Delivery_Cash_Select"
                //                               : typeId == 3 ? "FSM_TRN_Salary_Deduction_Auto_Done_Select"
                //                                             : typeId == 4 ? "FSM_TRN_Inv_Packaging_Select"
                //                                             : "FSM_TRN_Transaction_Multi_Select",
                //    "get_grid",
                //     "id", memberId, fromDate, toDate, invoiceNo, transactionType, requistionType, memberType, locationId, storeId, compeleted);

                return queryVar;
            }
            catch(Exception)
            {
                throw;  
            }

        }

        public async Task<GridEntity<InvoiceinfoVm>> GetLocationMapingLockerAssign(GridOptions options, string memberId, string fromDate, string toDate, string invoiceNo,
        string transactionType, string requistionType, string memberType, string locationId, string storeId, string compeleted, int typeId)
        {
            invoiceNo = _common.ResetInvoiceNumber(invoiceNo);
            CommonGet<InvoiceinfoVm> obj = new CommonGet<InvoiceinfoVm>();

            try
            {
                var cnstr = _connectionManager.GetFairCon();
                var queryVar = await obj.GetGridDataAnyConStrNotStatic(cnstr, options,
                                                        @"FSM_TRN_Inv_Delivery_Location_Maping_Select",
                                                         "get_grid",
                                                          "id", memberId, fromDate, toDate, invoiceNo,
                                                          transactionType, requistionType, memberType, locationId,
                                                          storeId, compeleted);

                return queryVar;
            }
            catch (SqlException sqlEx)
            {
                // Log SQL-specific error
                
                throw new Exception("A database error occurred while fetching location mapping locker assignments.");
            }
            catch (Exception ex)
            {
                // Log general error
                
                throw new Exception("An unexpected error occurred. Please try again later.");
            }
        }

        public async Task<GridEntity<InvoiceinfoVm>> GetLocationMapingLockerAssignedList(GridOptions options, string memberId, string fromDate, string toDate, string invoiceNo,
        string transactionType, string requistionType, string memberType, string locationId, string storeId, string compeleted, int typeId)
        {
            invoiceNo = _common.ResetInvoiceNumber(invoiceNo);
            CommonGet<InvoiceinfoVm> obj = new CommonGet<InvoiceinfoVm>(); 

            try
            {
                var cnstr = _connectionManager.GetFairCon();
                var queryVar = await obj.GetGridDataAnyConStrNotStatic(cnstr, options,
                                                        @"FSM_TRN_Inv_Delivery_Location_Maping_Assigned_Select", 
                                                         "get_grid",
                                                          "id", memberId, fromDate, toDate, invoiceNo,
                                                          transactionType, requistionType, memberType, locationId,
                                                          storeId, compeleted);

                return queryVar;
            }
            catch (SqlException sqlEx)
            {
                // Log SQL-specific error

                throw new Exception("A database error occurred while fetching location mapping locker assignments.");
            }
            catch (Exception ex)
            {
                // Log general error

                throw new Exception("An unexpected error occurred. Please try again later.");
            }
        }



        #endregion

        #region GetByInvoiceNumber
        public async Task<InvoiceinfoVm> GetByInvoiceNumber(int storeid,string invoiceNumber, string transactionDate, int transactionType)
        {
            InvoiceinfoVm returnSms = new InvoiceinfoVm();
            try
            {
                DynamicParameters param = new DynamicParameters();
                param.Add("@DeliverySlipNo", _common.ResetInvoiceNumber(invoiceNumber));
                param.Add("@StoreId", storeid);
                param.Add("@TransactionDate", transactionDate);
                param.Add("@TransactionType", transactionType);

                using (var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con))
                {
                    var strQuery = await con.QueryMultipleAsync("FSM_TRN_Sales_Return_Select", param, commandType: CommandType.StoredProcedure);
                    returnSms = strQuery.Read<InvoiceinfoVm>().FirstOrDefault();
                    returnSms = returnSms ?? new InvoiceinfoVm();

                    returnSms.DataList = returnSms.id == 0 ? returnSms.DataList : strQuery.Read<transaction_details_vm>().ToList();
                }
            }
            catch (Exception ex)
            {
                returnSms.DataList = new List<transaction_details_vm>();
                //throw;
            }
            return returnSms;
        }
        #endregion
        #region Get One Time Password
        public async Task<Input_Output_Vm> GetOTP(string mobilenumber,int userid,decimal amount)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            Input_Output_Vm timeMessage = await getAvailableTime(0, mobilenumber);
            try
            {
                
                //if (DateTime.Now.TimeOfDay.TotalHours <= _lockHours)
                if (timeMessage.id>0)
                {
                 
                    returnSms.result = _common.GenerateRandomOTP(6);
                    returnSms.id = string.IsNullOrEmpty(returnSms.result) ? 10 : 1;
                    if (returnSms.id == 1)
                    {

                        DynamicParameters param = new DynamicParameters();
                        //param.Add("@Id", 0);
                        param.Add("@OtpNumber", returnSms.result);
                        param.Add("@MobileNumber", mobilenumber);
                        //param.Add("@Requisition", 0);
                        param.Add("@UserId", userid);
                        using (var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con))
                        {
                            returnSms.referid = await con.QuerySingleOrDefaultAsync<long>("FSM_OTP_Insert", param, commandType: CommandType.StoredProcedure);

                            //returnSms.result = "(SNOWTEX) Dear Customer, Your Fair Price Canteen Order Amount is "
                            //                                                    + amount
                            //                                                    + " tk. and OTP is : "
                            //                                                    + returnSms.result;

                            //returnSms.result = _common.SendGlobalMessageAsync(mobilenumber, returnSms.result).Result.ErrorMessage;

                            returnSms.result = new ApiConnection().PostOTPMessageSendEx1(mobilenumber, returnSms.result, amount);
                            //returnSms.result = await new ApiConnection().PostOTPMessageSendByModem(mobilenumber, returnSms.result); 
                        }
                    }
                }
                else
                {
                    returnSms.id = 10;
                    returnSms.result = timeMessage.result;
                }

            }
            catch (Exception ex)
            {
                returnSms.id = 10;
                returnSms.result = ex.Message;
                //throw;
            }
            return returnSms;
        }
        #endregion




        #region private function List To DataTable 
        public DataTable ListToDataTable<T>(List<T> items)
        {
            DataTable dataTable = new DataTable(typeof(T).Name);
            PropertyInfo[] Props = typeof(T).GetProperties(BindingFlags.Public | BindingFlags.Instance);
            foreach (PropertyInfo prop in Props)
            {
                dataTable.Columns.Add(prop.Name); 
            }
            foreach (T item in items)
            {
                var values = new object[Props.Length];
                for (int i = 0; i < Props.Length; i++)
                {
                    values[i] = Props[i]?.GetValue(item, null);
                }
                dataTable.Rows.Add(values);
            }
            return dataTable;
        }
        #endregion

        public async Task<List<Dictionary<string, string>>> GetRequsitionListByPunch(string punchcardno, string date,int userid)
        {
            var dt = new DataTable();
            var _objList = new List<Dictionary<string, string>>();

            try
            {
                using (var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con))
                {
                    using (var command = con.CreateCommand())
                    {
                        var ss = _common.HexaDecimalToDecimal(punchcardno);
                        command.CommandText = "RPT_FSM_Invoice_By_Punch";
                        command.CommandType = CommandType.StoredProcedure;
                        command.Parameters.Add(new SqlParameter("@PunchCardNo", _common.HexaDecimalToDecimal(punchcardno)));
                        command.Parameters.Add(new SqlParameter("@Date", date));
                        await con.OpenAsync();
                        using (var reader = await command.ExecuteReaderAsync())
                        {
                            dt.Load(reader);
                            foreach (DataRow d in dt.Rows)
                            {
                                var list = new Dictionary<string, string>();
                                foreach (DataColumn dc in dt.Columns)
                                {
                                    list[dc.ColumnName] = d[dc].ToString();
                                }
                                _objList.Add(list);
                            }
                        }

                        if (_objList.Count()>0)
                        {
                            await _common.From_FPC_To_Payroll(-1, userid);
                        }
                        /*
                         List<FSM_GroceryDeductionVm> payList = _objList.GroupBy(row => new
                        {
                            Id = row.ContainsKey("Id") ? row["Id"] : ""
                        }).Select(group => new FSM_GroceryDeductionVm
                        {
                            Id = Convert.ToInt64(group.Key.Id),
                            ReferType = 0,
                            PayrollId = group.FirstOrDefault().ContainsKey("PayrollId") ? Convert.ToInt64(group.FirstOrDefault()["PayrollId"]) : 0,
                            Doj = group.FirstOrDefault().ContainsKey("TransactionDate") ? Convert.ToDateTime(group.FirstOrDefault()["TransactionDate"]) : DateTime.MinValue,
                            Balance = group.FirstOrDefault().ContainsKey("PerInvoicTotal") ? Convert.ToDecimal(group.FirstOrDefault()["PerInvoicTotal"]) : 0
                        }).Where(s => s.PayrollId > 0).ToList();
                        if (payList.Any())
                        {
                            await FinallyDeliveryDone(payList, _objList[0]["PayrollConnectId"],userid==0? Convert.ToInt32(_objList[0]["createdby"]):userid,"");
                        }
                        */
                    }
                }
            }
            catch (Exception ex)
            {
                ex.Message.ToString();
            }

            return _objList;
        }


        public async Task<List<Dictionary<string, string>>> GetRequsitionListByPunchPrint(string punchcardno,  int userid)
        {
            var dt = new DataTable();
            var _objList = new List<Dictionary<string, string>>();

            try
            {
                using (var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con))
                {
                    using (var command = con.CreateCommand())
                    {
                        var ss = _common.HexaDecimalToDecimal(punchcardno);
                        command.CommandText = "RPT_FSM_Invoice_Print_By_Punch";
                        command.CommandType = CommandType.StoredProcedure;
                        command.Parameters.Add(new SqlParameter("@PunchCardNo", _common.HexaDecimalToDecimal(punchcardno)));
                        command.Parameters.Add(new SqlParameter("@UserId", userid));
                        await con.OpenAsync();
                        using (var reader = await command.ExecuteReaderAsync())
                        {
                            dt.Load(reader);
                            foreach (DataRow d in dt.Rows)
                            {
                                var list = new Dictionary<string, string>();
                                foreach (DataColumn dc in dt.Columns)
                                {
                                    list[dc.ColumnName] = d[dc].ToString();
                                }
                                _objList.Add(list);
                            }
                        }

                        //if (_objList.Count() > 0)
                        //{
                        //    await _common.From_FPC_To_Payroll(-1, userid);
                        //}


                        //List<FSM_GroceryDeductionVm> payList = _objList.GroupBy(row => new
                        //{
                        //    Id = row.ContainsKey("Id") ? row["Id"] : ""
                        //}).Select(group => new FSM_GroceryDeductionVm
                        //{
                        //    Id = Convert.ToInt64(group.Key.Id),
                        //    ReferType = 0,
                        //    PayrollId = group.FirstOrDefault().ContainsKey("PayrollId") ? Convert.ToInt64(group.FirstOrDefault()["PayrollId"]) : 0,
                        //    Doj = group.FirstOrDefault().ContainsKey("TransactionDate") ? Convert.ToDateTime(group.FirstOrDefault()["TransactionDate"]) : DateTime.MinValue,
                        //    Balance = group.FirstOrDefault().ContainsKey("Amount") ? Convert.ToDecimal(group.FirstOrDefault()["Amount"]) : 0
                        //}).Where(s => s.PayrollId > 0).ToList();
                        //if (payList.Any())
                        //{
                        //    await FinallyDeliveryDone(payList, _objList[0]["PayrollConnectId"],userid==0? Convert.ToInt32(_objList[0]["createdby"]):userid,"");
                        //}
                    }



                }
            }
            catch (Exception ex)
            {
                ex.Message.ToString();
            }

            return _objList;
        }

        public async Task<List<fsm_item_select_vm>> GetDateWiseSalesRateByMember_bulk(List<int> itemidList, long memberid)
        {
            string concatenatedString = String.Join(",", itemidList);

            DynamicParameters param = new DynamicParameters();
            param.Add("@ItemId", concatenatedString);
            param.Add("@StoreId", 3);
            param.Add("@MemberShipId", memberid);
            param.Add("@LimitId", 1);

            using (var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con))
            {
                List<fsm_item_select_vm> data = (await con.QueryAsync<fsm_item_select_vm>("FSM_SalesRate_With_Quantity_By_Req_bulk", param, commandType: CommandType.StoredProcedure)).ToList();
                return data;
            }

        }


        #region Transaction Summary By Memberber Date:29/08/2024 
        public async Task<List<Dictionary<string, string>>> GetTransactionSummaryByMemberShipId(long membershipId) 
        {
            List<SqlParameter> parameterList = new List<SqlParameter>();
            parameterList.Add(new SqlParameter("@MemberShipId", membershipId));
            SqlParameter[] parameters = parameterList.ToArray();
            var result = await _dataManager.ReturnDictionaryListBySP(_dataManager.GetFairCon(), @"RPT_FSM_TransactionSummary_By_MemberShipId", parameters);
            return result;
        }
        #endregion


        #region GetByInvoiceNumberForCancel
        public async Task<InvoiceinfoVm> GetByInvoiceNumberForCancel(int storeid, string invoiceNumber, string transactionDate, int transactionType) 
        {
            InvoiceinfoVm returnSms = new InvoiceinfoVm();
            try
            {
                DynamicParameters param = new DynamicParameters();
                param.Add("@DeliverySlipNo", _common.ResetInvoiceNumber(invoiceNumber));
                param.Add("@StoreId", storeid);
                param.Add("@TransactionDate", transactionDate);
                param.Add("@TransactionType", transactionType);

                using (var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.fair_con))
                {
                    var strQuery = await con.QueryMultipleAsync("FSM_TRN_Sales_Cancel_Select", param, commandType: CommandType.StoredProcedure);
                    returnSms = strQuery.Read<InvoiceinfoVm>().FirstOrDefault();
                    returnSms = returnSms ?? new InvoiceinfoVm();

                    returnSms.DataList = returnSms.id == 0 ? returnSms.DataList : strQuery.Read<transaction_details_vm>().ToList();
                }
            }
            catch (Exception ex)
            {
                returnSms.DataList = new List<transaction_details_vm>();
                //throw;
            }
            return returnSms;
        }
        #endregion

        #region Invoice InvoiceCancel
        public async Task<Input_Output_Vm> InvoiceCancel(transaction_vm _dataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {

                List<SqlParameter> parameterList = new List<SqlParameter>();
                parameterList.Add(new SqlParameter("@SaveOption", 1));
                parameterList.Add(new SqlParameter("@UserId", _dataValue.userid));
                parameterList.Add(new SqlParameter("@Id", _dataValue.id));
                parameterList.Add(new SqlParameter("@IdentityValue", SqlDbType.BigInt, 20, ParameterDirection.Output, false, 0, 0, "", DataRowVersion.Default, null));
                parameterList.Add(new SqlParameter("@ErrNo", SqlDbType.Int, 20, ParameterDirection.Output, false, 0, 0, "", DataRowVersion.Default, null));
                SqlParameter[] parameters = parameterList.ToArray();
                var objResult = await _dataManager.SaveDataBySP(_dataManager.GetFairCon(), @"FSM_TRN_Sales_Cancel_Insert", parameters);

                returnSms.result = objResult.Message;
                returnSms.id = 1;
                returnSms.referid = _dataValue.id;

            }

            catch (Exception ex)
            {
                returnSms.id = 10;
                returnSms.result = ex.Message;
            }
            return returnSms;
        }
        #endregion

        #region add Or delete Item From Requisition date: 05/10/2024
        private  async Task<Input_Output_Vm> DeleteOrAddOrderItem(int saveoption ,item_add_delete_vm _dataValue)  
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {

                List<SqlParameter> parameterList = new List<SqlParameter>();
                parameterList.Add(new SqlParameter("@SaveOption", saveoption)); 
                parameterList.Add(new SqlParameter("@UserId", _dataValue.userid));
                parameterList.Add(new SqlParameter("@Id", _dataValue.id));
                parameterList.Add(new SqlParameter("@RequisitionId", _dataValue.requisitionid));
                parameterList.Add(new SqlParameter("@ItemId", _dataValue.itemid));
                parameterList.Add(new SqlParameter("@ItemDescription", _dataValue.itemdescription));
                parameterList.Add(new SqlParameter("@Rate", _dataValue.salerate));
                parameterList.Add(new SqlParameter("@LocalRate", _dataValue.localrate));
                parameterList.Add(new SqlParameter("@DiscountAmount", _dataValue.discountamount));
                parameterList.Add(new SqlParameter("@DistributedQty", _dataValue.quantity));
                parameterList.Add(new SqlParameter("@RequestedQty", _dataValue.requestedqty));
                parameterList.Add(new SqlParameter("@StoreId", _dataValue.storeid));
                parameterList.Add(new SqlParameter("@MemberShipId", _dataValue.memberid));
                parameterList.Add(new SqlParameter("@TransactionTypeId", _dataValue.transactiontype));
                parameterList.Add(new SqlParameter("@requisitiontype", _dataValue.requistiontype));

                parameterList.Add(new SqlParameter("@IdentityValue", SqlDbType.BigInt, 20, ParameterDirection.Output, false, 0, 0, "", DataRowVersion.Default, null));
                parameterList.Add(new SqlParameter("@ErrNo", SqlDbType.Int, 20, ParameterDirection.Output, false, 0, 0, "", DataRowVersion.Default, null));
                SqlParameter[] parameters = parameterList.ToArray();
                var objResult = await _dataManager.SaveDataBySP(_dataManager.GetFairCon(), @"FSM_TRN_Transaction_Sales_Item_Add_Or_Delete", parameters);  

                returnSms.result = objResult.Message;
                returnSms.referid = Int64.Parse(objResult.ResultID);
            }
            catch (Exception ex)
            {
                returnSms.id = 10;
                returnSms.result = ex.Message;
            }
            return returnSms;
        }
        private int deleteOrderitem = 1,
                addorderItem = 2; 
        public async Task<Input_Output_Vm> DeleteOrderItem( item_add_delete_vm _dataValue) 
        {
            var result = await DeleteOrAddOrderItem(deleteOrderitem, _dataValue);
            return result; 
        }
        public async Task<Input_Output_Vm> AddOrderItem(item_add_delete_vm _dataValue) 
        {
            var result = await DeleteOrAddOrderItem(addorderItem, _dataValue); 
            return result;
        }
        #endregion

        #region Bill generate 
        private int LoadBillGenerateData = 1, 
               LoadDailyBillData = 2; 
        private async Task<List<T>> GetBillData<T>(int LoadOption, int StoreId, DateTime Fromdate, DateTime Todate, long MemberId, int Approval = -1) where T : class, new()
        {
            string getSp = @"FSM_TRN_Bill_Generate_Select";
            List<SqlParameter> parameterList = new List<SqlParameter>();
            parameterList.Add(new SqlParameter("@LoadOption", LoadOption));
            parameterList.Add(new SqlParameter("@StoreId", StoreId));
            parameterList.Add(new SqlParameter("@Fromdate", Fromdate));
            parameterList.Add(new SqlParameter("@Todate", Todate));
            parameterList.Add(new SqlParameter("@MemberId", MemberId));
            parameterList.Add(new SqlParameter("@Approval", Approval));
            SqlParameter[] parameters = parameterList.ToArray();

            var list = await _dataManager.ReturnListBySP<T>(_dataManager.GetFairCon(), getSp, parameters);
            return list;
        }

        public async Task<List<BillGenerateModel>> GetBillGenerateData(int StoreId, DateTime Fromdate, DateTime Todate, long MemberId)  
        {
            var list = await GetBillData<BillGenerateModel>(LoadBillGenerateData,StoreId, Fromdate, Todate, MemberId);  
            return list; 
        }
        public async Task<List<BillGenerateModel>> GetDailyBillData(int StoreId, DateTime Fromdate, DateTime Todate, long MemberId, int Approval)
        {
            var list = await GetBillData<BillGenerateModel>(LoadDailyBillData, StoreId, Fromdate, Todate, MemberId, Approval);
            return list;
        }

        public async Task<Input_Output_Vm> PostBillGenerateData( int userid, int storeid, long membershipId,  List<FPCReferIdModel> obj)  
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                List<SqlParameter> parameterList = new List<SqlParameter>();
                parameterList.Add(new SqlParameter("@UserId", userid));
                parameterList.Add(new SqlParameter("@StoreId", storeid));
                parameterList.Add(new SqlParameter("@MembershipId", membershipId));
                parameterList.Add(new SqlParameter("@ReferIdList", await _dataManager.ListToDataTable(obj))); 

                parameterList.Add(new SqlParameter("@IdentityValue", SqlDbType.BigInt, 20, ParameterDirection.Output, false, 0, 0, "", DataRowVersion.Default, null));
                parameterList.Add(new SqlParameter("@ErrNo", SqlDbType.Int, 20, ParameterDirection.Output, false, 0, 0, "", DataRowVersion.Default, null));
                SqlParameter[] parameters = parameterList.ToArray();
                var objResult = await _dataManager.SaveDataBySP(_dataManager.GetFairCon(), @"FSM_TRN_Bill_Generate_Insert", parameters);

                returnSms.result = objResult.Message;
                returnSms.referid = Int64.Parse(objResult.ResultID);
            }
            catch (Exception ex)
            {
                returnSms.id = 10;
                returnSms.result = ex.Message;
            }
            return returnSms;
        }


        private int SingleBillApproval = 1,
                    BulkBillApproval = 2; 
        private async Task<ResultObject> SetBilData(int? SaveOption,int UserId, long LedgerId, string LedgerIdList)
        {

            ResultObject objResult = new ResultObject();
            List<SqlParameter> parameterList = new List<SqlParameter>();
            parameterList.Add(new SqlParameter("@SaveOption", SaveOption));
            parameterList.Add(new SqlParameter("@UserId", UserId));
            parameterList.Add(new SqlParameter("@LedgerId", LedgerId));
            parameterList.Add(new SqlParameter("@LedgerIdList", LedgerIdList));

            parameterList.Add(new SqlParameter("@IdentityValue", SqlDbType.BigInt, 20, ParameterDirection.Output, false, 0, 0, "", DataRowVersion.Default, null));
            parameterList.Add(new SqlParameter("@ErrNo", SqlDbType.Int, 20, ParameterDirection.Output, false, 0, 0, "", DataRowVersion.Default, null));
            SqlParameter[] parameters = parameterList.ToArray();
            objResult = await _dataManager.SaveDataBySP(_dataManager.GetFairCon(), @"FSM_TRN_Bill_Approval_Insert", parameters);
            return (objResult);
        }
        public async Task<ResultObject> SaveSingleBillApproval(int UserId, long LedgerId) 
        {
            var result = await SetBilData(SingleBillApproval, UserId ,LedgerId ,"");
            return result;
        }
        public async Task<ResultObject> SaveBulkBillApproval(int UserId,string LedgerIdList)
        {
            var result = await SetBilData(BulkBillApproval, UserId, 0, LedgerIdList);  
            return result;
        }

        #endregion 

        private bool IsCurrentTimeWithinRangeByEmployee(string Start, string End, string membershipId)   
        {


            TimeSpan timeNow = DateTime.Now.TimeOfDay;
            var timeIntervals = new List<TimeInterval>
            {
             new TimeInterval { Start = "22:00", End = "07:30" }
            ,new TimeInterval { Start = Start, End = End }
            };

            foreach (var interval in timeIntervals)
            {
                var start = interval.StartTimeSpan;
                var end = interval.EndTimeSpan;

                // Check if the interval spans over midnight
                if (start <= end)
                {
                    // Normal case: interval within the same day
                    if (timeNow >= start && timeNow < end)
                    {
                        return true;
                    }
                }
                else
                {
                    // Interval spans over midnight
                    if (timeNow >= start || timeNow < end)
                    {
                        return true;
                    }
                }
            }
            return false;
        }

        public async Task<string> SendGlobalMessageAsync(MessageSendModel smsObj)
        {
            string result = "";
            try
            {
                string token = "109961539011714988341103396fe6f1b0a8060560cb748eb2d36";
                string message = Uri.EscapeUriString(smsObj.mgsTxt);
                string url = $"http://api.greenweb.com.bd/api.php?token={token}&to={smsObj.mobilenumber}&message={message}";

                using (HttpClient client = new HttpClient())
                {
                    HttpResponseMessage response = await client.GetAsync(url);
                    if (response.IsSuccessStatusCode)
                    {
                        result = await response.Content.ReadAsStringAsync();
                    }
                    else
                    {
                        result = $"HTTP Error: {(int)response.StatusCode} - {response.ReasonPhrase}";
                    }
                }
            }
            catch (HttpRequestException httpEx)
            {
               
               result = $"Network error: {httpEx.Message}";
            }
            catch (Exception ex)
            {
              
               result = $"An unexpected error occurred: {ex.Message}";
            }
            return result;
        }

        /*
                //Create SMS AND Mail Option 

                #region OTP Global Date: 02/10/2024 
                public async Task<string> SendGlobalMessageAsync(MessageSendModel smsObj)
                {
                    string result = "";
                    try
                    {
                        string token = "109961539011714988341103396fe6f1b0a8060560cb748eb2d36";
                        string message = Uri.EscapeUriString(smsObj.mgsTxt);
                        string url = $"http://api.greenweb.com.bd/api.php?token={token}&to={smsObj.mobilenumber}&message={message}";

                        using (HttpClient client = new HttpClient())
                        {
                            HttpResponseMessage response = await client.GetAsync(url);
                            if (response.IsSuccessStatusCode)
                            {
                                result = await response.Content.ReadAsStringAsync();
                            }
                            else
                            {
                                result = $"HTTP Error: {(int)response.StatusCode} - {response.ReasonPhrase}";
                            }
                        }
                    }
                    catch (HttpRequestException httpEx)
                    {
                         Handle network-related errors
                        result = $"Network error: {httpEx.Message}";
                    }
                    catch (Exception ex)
                    {
                         Handle any other errors
                        result = $"An unexpected error occurred: {ex.Message}";
                    }
                    return result;
                }

                #endregion

                #region Mail Global  Date: 02/11/2024 
                public async Task<string> SendGlobalMailAsync(MailSendModel mailObj)
                {
                    try
                    {
                        var msg = new MailMessage
                        {
                            From = new MailAddress("afzalhossainjsr@gmail.com"),
                            Subject = mailObj.subject,
                            Body = mailObj.mailbodyHtml,
                            IsBodyHtml = true
                        };

                        // Add the recipient
                        msg.To.Add(mailObj.to);

                        // Add CC and BCC if provided
                        if (!string.IsNullOrEmpty(mailObj.cc))
                        {
                            msg.CC.Add(mailObj.cc);
                        }

                        if (!string.IsNullOrEmpty(mailObj.bcc))
                        {
                            msg.Bcc.Add(mailObj.bcc);
                        }

                        // Add file attachments if any
                        if (mailObj.filepath != null && mailObj.filepath.Count > 0)
                        {
                            foreach (var filePath in mailObj.filepath)
                            {
                                if (System.IO.File.Exists(filePath)) // Check if file exists
                                {
                                    var attachment = new Attachment(filePath);
                                    msg.Attachments.Add(attachment);
                                }
                                else
                                {
                                    return $"Attachment file not found: {filePath}";
                                }
                            }
                        }

                        // Add URL file attachments if any
                        if (mailObj.fileUrl != null && mailObj.fileUrl.Count > 0)
                        {
                            using (HttpClient httpClient = new HttpClient())
                            {
                                foreach (var fileUrl in mailObj.fileUrl)
                                {
                                    try
                                    {
                                        HttpResponseMessage response = await httpClient.GetAsync(fileUrl);
                                        if (response.IsSuccessStatusCode)
                                        {
                                            Stream fileStream = await response.Content.ReadAsStreamAsync();
                                            string fileName = Path.GetFileName(new Uri(fileUrl).AbsolutePath); 
                                            msg.Attachments.Add(new Attachment(fileStream, fileName));
                                        }
                                        else
                                        {
                                            return $"Failed to download file from URL: {fileUrl}";
                                        }
                                    }
                                    catch (Exception ex)
                                    {
                                        return $"Error downloading file from URL: {fileUrl} - {ex.Message}";
                                    }
                                }
                            }
                        }


                        // Configure SMTP client
                        using (SmtpClient client = new SmtpClient())
                        {
                            //https://security.google.com/settings/security/apppasswords //create credential password
                            client.EnableSsl = true;
                            client.UseDefaultCredentials = false;
                            //client.Credentials = new NetworkCredential("afzalhossainjsr@gmail.com", "jrkcorgwqafnefyu");
                           // client.Credentials = new NetworkCredential("kamrul6865@gmail.com", "iuge jikp imyh pumc");
                            client.Credentials = new NetworkCredential(mailObj.from, mailObj.cpwd);
                            client.Host = "smtp.gmail.com";
                            client.Port = 587;
                            client.DeliveryMethod = SmtpDeliveryMethod.Network;

                            // Send email asynchronously
                            await client.SendMailAsync(msg);
                        }

                        return "Mail sent successfully!";
                    }
                    catch (SmtpException smtpEx)
                    {
                        // Handle SMTP-specific errors
                        return $"SMTP error occurred: {smtpEx.Message}";
                    }
                    catch (Exception ex)
                    {
                        // Handle any other errors
                        return $"An error occurred: {ex.Message}";
                    }
                }

                #endregion

                */

    }

    public static class TimeSettings
    {
            private static List<TimeInterval> _timeIntervals = new List<TimeInterval>
            {
            new TimeInterval { Start = "22:00", End = "07:30" }
            ,new TimeInterval { Start = "12:00", End = "14:00" }
            };
        public static string _lockMgs = "Your order is available from 10:00 PM to  07:30 AM!! AND 12:00PM To 14:00PM"; 
        //public static string _lockMgs = "Your order is available from 10:00 PM to  07:30 AM!!"; // apps 

        public static List<TimeInterval> GetTimeIntervals() => _timeIntervals;

        public static void SetTimeIntervals(List<TimeInterval> intervals)
        {
            _timeIntervals = intervals;
        }
        // Get Lock Message
        public static string GetLockMessage() => _lockMgs;

        // Set Lock Message
        public static void SetLockMessage(string newMessage)
        {
            _lockMgs = newMessage;
        }

        public static bool IsCurrentTimeWithinRange() 
        {
            TimeSpan timeNow = DateTime.Now.TimeOfDay;
            var timeIntervals = TimeSettings.GetTimeIntervals();

            foreach (var interval in timeIntervals)
            {
                var start = interval.StartTimeSpan;
                var end = interval.EndTimeSpan;

                // Check if the interval spans over midnight
                if (start <= end)
                {
                    // Normal case: interval within the same day
                    if (timeNow >= start && timeNow < end)
                    {
                        return true;
                    }
                }
                else
                {
                    // Interval spans over midnight
                    if (timeNow >= start || timeNow < end)
                    {
                        return true;
                    }
                }
            }

            return false;
        }




    }


    public class TimeInterval
    {
        public string Start { get; set; } // e.g., "12:00"
        public string End { get; set; }   // e.g., "14:00"

        // Convenience properties to convert strings to TimeSpan
        public TimeSpan StartTimeSpan => TimeSpan.Parse(Start);
        public TimeSpan EndTimeSpan => TimeSpan.Parse(End);
    }


}