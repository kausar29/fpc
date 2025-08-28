using BusinessDataModel.Entities;
using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.Entities.FairShopManagement.TransactionOX;
using BusinessDataModel.EntityBase;
using DAL.Common;
using Dapper;
using Newtonsoft.Json;
using RepositoryLayer.DBConnection;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Reflection;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.FairShopManagement.Transaction
{
    public class fsm_transactionsOXRepository : Ifsm_transactionsOXRepository
    {

        readonly CommonDataService _common = new CommonDataService();
        private readonly ConnectionManager _connectionManager;

        private readonly Ifsm_transactionsRepository _fsm_rpstry;
        private readonly int StoreId = 5;

        public fsm_transactionsOXRepository(ConnectionManager connectionManager, Ifsm_transactionsRepository fsm_rpstry)
        {
            _connectionManager = connectionManager;
            _fsm_rpstry = fsm_rpstry;
        }

        public async Task<List<TransactionOXItemModel>> GetFSM_Store_Wise_StockDatas(int? itemid, int? storeid)
        {
            var param = new DynamicParameters();
            param.Add("@ItemId", itemid);
            param.Add("@StoreId", storeid);

            using (var con = new SqlConnection(Connection.fair_con))
            {
                await con.OpenAsync();
                var salesRateList = await con.QueryAsync<TransactionOXItemModel>(
                    "FSM_Store_Wise_StockDatas_OX_Select",
                    param,
                    commandType: CommandType.StoredProcedure
                );

                // Convert IEnumerable to List
                return salesRateList.ToList();
            }
        }
        public async Task<fsm_member_info> GetMemberShipInformation(string punchcardno)
        {
            fsm_member_info returnSms = new fsm_member_info();
            try
            {
                using (var con = new SqlConnection(Connection.fair_con))
                {
                    await con.OpenAsync();
                    DynamicParameters param = new DynamicParameters();
                    param.Add("@MemberShipNo", "");
                    param.Add("@MobileNumber", "");
                    param.Add("@UserId", 0);
                    param.Add("@PunchCardNo", _common.HexaDecimalToDecimal(punchcardno));

                    returnSms = await con.QuerySingleOrDefaultAsync<fsm_member_info>("FSM_TRN_EmployeeInfo_Select", param, commandType: CommandType.StoredProcedure);
                    returnSms = returnSms != null && returnSms.membertype == 1 ? returnSms : new fsm_member_info();

                };
            }
            catch (Exception ex)
            {
                returnSms = new fsm_member_info();
                //throw;
            }
            return returnSms;
        }

        private void FillParameter(List<TransactionOXModel> _dataValue, DynamicParameters param)
        {
           
            param.Add("@Id", 0);
            param.Add("@MemberShipId", _dataValue.FirstOrDefault().membershipId);
            param.Add("@MobileNumber", _dataValue.FirstOrDefault().mobileNumber);
            param.Add("@Address", _dataValue.FirstOrDefault().address);
            param.Add("@TotalAmount", _dataValue.Sum(s => s.quantity * s.salesRate));
            var data = _connectionManager.ListToDataTable((from a in _dataValue
                                                           select new transaction_details_vm() {
                                                            id = a.id,
                                                            itemid = a.itemId,
                                                            quantity = a.quantity,
                                                            salerate = a.salesRate,
                                                            localrate = a.localRate,
                                                            itemdescription = a.itemDesc
                                                           }).ToList());
            param.Add("@Type_FSM_TRN_transaction_details", data.AsTableValuedParameter("dbo.Type_FSM_TRN_transaction_details"));
            param.Add("@StoreId", StoreId);
            param.Add("@LocationId", _dataValue.FirstOrDefault().locationId);
        }


        public async Task<List<TransactionOXModel>> AddOXTransaction(List<TransactionOXModel> _addDataValue) 
        {
            List<TransactionOXModel> returnLIst = new List<TransactionOXModel>();
            Input_Output_Vm returnSms = new Input_Output_Vm() { id = 10 };
            try
            {
                string tblName = "FSM_TRN_RequisitionOrTransactionDatas";
                _addDataValue = _addDataValue ?? new List<TransactionOXModel>();
                _addDataValue = _addDataValue.Where(s => s.itemId >0  && s.quantity > 0 && s.salesRate > 0 ).ToList();
                if (_addDataValue.Any())
                {

                    using (var con = new SqlConnection(_connectionManager.GetFairCon()))
                    {
                        await con.OpenAsync();
                        var param = new DynamicParameters();
                        FillParameter(_addDataValue, param);

                        returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_TRN_Transaction_Sales_Insert_OX_POS", param, commandType: CommandType.StoredProcedure);

                        long invoiceNo = returnSms.id == 1 ? Convert.ToInt64(returnSms.result) : 0;
                        if (invoiceNo > 0)
                        {
                            /*
                            returnSms = _addDataValue.FirstOrDefault().memberType == 1
                                       ? await _fsm_rpstry.NewDeliveryDone(invoiceNo,
                                                                       _addDataValue.FirstOrDefault().payrollId,
                                                                       2,
                                                                       DateTime.Today,
                                                                       returnSms.balance,
                                                                       _addDataValue.FirstOrDefault().payrollConnectionId,
                                                                       0)
                                            : returnSms;*/
                            InvoiceinfoVm invoiceinfoVm = await _fsm_rpstry.GetByID(invoiceNo);
                            returnLIst = (from a in _addDataValue
                                          join b in invoiceinfoVm.DataList on a.itemId equals b.itemid
                                          select ResetTransactionOX(a, b.quantity, invoiceinfoVm.invoicenumber)).ToList();

                        }
                        returnSms = await _common.Transaction_Log_Function(_addDataValue[0].adloginid.Value, tblName, _addDataValue[0].userid, returnSms.id, returnSms.result, returnSms.id);
                    }
                }

            }
            catch (Exception ex)
            {
                returnLIst = new List<TransactionOXModel>();
                //returnSms.id = 10;
                //returnSms.result = ex.Message;
            }
            return returnLIst;
        }

        private TransactionOXModel ResetTransactionOX(TransactionOXModel x,decimal qty, string invoiceNumber)
        {
            x.quantity = qty;
            x.invoiceNumber = invoiceNumber;
            return x;

        }
    }
}