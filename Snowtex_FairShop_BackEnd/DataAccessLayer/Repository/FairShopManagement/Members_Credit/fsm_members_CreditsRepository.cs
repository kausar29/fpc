using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.EntityBase;
using DAL.Common;
using Dapper;
using RepositoryLayer.DBConnection;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.FairShopManagement.Members_Credit
{
    public class fsm_members_CreditsRepository : Ifsm_members_CreditsRepository
    {
        readonly CommonDataService _common = new CommonDataService();

        #region FillParameter
        private void FillParameter(fsm_member_credit_vm _dataValue, DynamicParameters param)
        {
            param.Add("@Id", _dataValue.id);
            //param.Add("@ItemId", _dataValue.itemid);
            //param.Add("@StoreId", _dataValue.storeid);
            //param.Add("@LocationMappingId", _dataValue.locationmappingid);
            //param.Add("@TransactionDate", _dataValue.transactiondate);
            //param.Add("@Quantity", _dataValue.quantity);
            //param.Add("@IsOpening", _dataValue.isopening);
            //param.Add("@SSOGNO", _dataValue.ssogno);
            //param.Add("@Comments", _dataValue.comments);
            //param.Add("@Active", _dataValue.active);
            //param.Add("@TransactionTypeId", _dataValue.transactiontypeid);
            //param.Add("@PurchaseRate", _dataValue.purchaserate);
            ////Common Security
            //if (_dataValue.userid > 0)
            //    param.Add("@UserId", _dataValue.userid);
            //if (_dataValue.adloginid.HasValue)
            //    param.Add("@ADLoginId", _dataValue.adloginid);
        }
        private void FillQtyLimitParameter(stock_inventory_vm _dataValue, DynamicParameters param, int typeNo = 0)
        {
            param.Add("@Id", _dataValue.id);
            param.Add("@ItemId", _dataValue.itemid);
            param.Add("@StoreId", _dataValue.storeid);
            param.Add("@LocationMappingId", _dataValue.locationmappingid);
            param.Add("@EffectiveDate", DateTime.Today);
            param.Add("@Quantity", _dataValue.quantity);

            param.Add("@SSOGNO", _dataValue.ssogno);
            param.Add("@Comments", _dataValue.comments);
            param.Add("@Active", _dataValue.active);
            //Common Security
            if (_dataValue.userid > 0)
                param.Add("@UserId", _dataValue.userid);
            if (_dataValue.adloginid.HasValue)
                param.Add("@ADLoginId", _dataValue.adloginid);
        }
        #endregion

        #region Member Credit Add
        public async Task< Input_Output_Vm> MemberCreditAdd(fsm_member_info _addDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                string tblName = "FSM_ACC_BalanceHistoryDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {
                    if (_addDataValue.balance != 0 && _addDataValue.id > 0)
                    {
                        var param = new DynamicParameters();
                        param.Add("@Id", _addDataValue.id);
                        param.Add("@Year", DateTime.Now.Year);
                        param.Add("@Month", DateTime.Now.Month);
                        param.Add("@Balance", _addDataValue.balance);
                        param.Add("@BalanceType", _addDataValue.membertype);
                        param.Add("@UserId", _addDataValue.userid);
                        param.Add("@SSOGNO", _addDataValue.ssogno);
                        param.Add("@ADLoginId", _addDataValue.adloginid);
                        using (var con = new SqlConnection(Connection.fair_con))
                        {
                            await con.OpenAsync();
                            returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_Member_Credit_Balance_Insert", param, commandType: CommandType.StoredProcedure);
                            returnSms = await _common.Transaction_Log_Function(_addDataValue.adloginid.Value, tblName, _addDataValue.userid, returnSms.id, returnSms.result, returnSms.id);
                        };
                    }
                    else
                        returnSms = new Input_Output_Vm() { id = 10, result = _addDataValue.id.ToString() };
                }
            }
            catch (Exception ex)
            {
                returnSms.result = ex.Message;
                //throw;
            }
            return returnSms;
        }
        public async Task<GridEntity<fsm_member_balance_history_vm>> GetBalanceHistory(GridOptions options, long memberid, int year)
        {
            return await CommonGet<fsm_member_balance_history_vm>.GetGridDataAnyConStr(Connection.fair_con, options, "FSM_Member_Credit_Balance_Select",
                "get_grid", "id", memberid.ToString(), year == 0 ? "" : year.ToString());
        }
        #endregion
        #region AddEdit Operation
        public async Task< Input_Output_Vm> AddUpdate(fsm_member_credit_vm _addDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                string tblName = "FSM_ACC_BalanceHistoryDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {
                    if (_addDataValue.balance != _addDataValue.dueamount)
                    {
                        var param = new DynamicParameters();
                        param.Add("@Id", _addDataValue.id);
                        param.Add("@Amount", _addDataValue.dueamount);
                        param.Add("@UserId", _addDataValue.userid);

                        using (var con = new SqlConnection(Connection.fair_con))
                        {
                            await con.OpenAsync();
                            returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_TRN_Salary_Deduction_Update", param, commandType: CommandType.StoredProcedure);
                            await _common.Transaction_Log_Function(_addDataValue.adloginid.Value, tblName, _addDataValue.userid, returnSms.id, returnSms.result, returnSms.id);
                        }
                    }

                    else
                        returnSms = new Input_Output_Vm() { id = 10, result = _addDataValue.id.ToString() };
                    } 
            }
            catch (Exception ex)
            {
                returnSms.result = ex.Message;
                //throw;
            }
            return returnSms;
        }
        #endregion
        #region ApprovingUpdated Operation
        public async Task< Input_Output_Vm> ApprovingUpdated(search_by_pymorm_vm _addDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                string tblName = "FSM_ACC_BalanceHistoryDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {
                    if (_addDataValue.year > 0)
                    {
                        using var con = new SqlConnection(Connection.fair_con);
                        var param = new DynamicParameters();
                        param.Add("@Id", _addDataValue.id);
                        param.Add("@MemberId", _addDataValue.allyesno ? "" : _common.SetLongJoin(_addDataValue.DataList.Select(s => s.memberid).ToList()));
                        param.Add("@Year", _addDataValue.year);
                        param.Add("@Month", _addDataValue.month);
                        param.Add("@IsOpening", 1);

                        List<fsm_item_select_vm> dataList = (from a in con.QueryAsync<InvoiceinfoVm>("FSM_TRN_Salary_Deduction_Locked", param,
                                                                 commandType: CommandType.StoredProcedure).Result.GroupBy(g => g.membershipno).ToList()
                                                             select ApproveStatusUpdateFunction(a.ToList(), a.Key,
                                                                                                 a.FirstOrDefault().changeamount,
                                                                                                 _addDataValue.userid)).ToList();
                        if (dataList.Count() > 0)
                        {
                           await con.ExecuteAsync(_common.SetStringJoin(dataList.Select(s => s.description).ToList(), " "));
                            returnSms = await _common.Transaction_Log_Function(_addDataValue.adloginid.Value, tblName, _addDataValue.userid, 1,
                                                _common.SetStringJoin(dataList.Select(s => s.label).ToList(), ","), 1);

                        }

                    }
                    else
                        returnSms = new Input_Output_Vm() { id = 10, result = _addDataValue.id.ToString() };
                }
            }
            catch (Exception ex)
            {
                returnSms.id = 100;
                returnSms.result = ex.Message;
               // throw;
            }
            return returnSms;
        }
        #endregion

        #region GetYearClosing
        public async Task< Input_Output_Vm> GetYearClosing(int year, int userid, Guid adloginid)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                string tblName = "FSM_ACC_BalanceHistoryDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {
                    if (year > 0)
                    {
                        using var con = new SqlConnection(Connection.fair_con);
                        var param = new DynamicParameters();
                        param.Add("@Year", year);
                        param.Add("@UserId", userid);

                        returnSms =await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_TRN_Salary_Deduction_Opening", param,
                                                              commandType: CommandType.StoredProcedure);
                        returnSms =await _common.Transaction_Log_Function(adloginid, tblName, userid, 1, "0", 1);
                    }
                    else
                        returnSms = new Input_Output_Vm() { id = 10 };
                }
            }
            catch (Exception ex)
            {
                returnSms.result = ex.Message;
                //throw;
            }
            return returnSms;
        }
        #endregion
        #region GridALL
        public async Task<GridEntity<fsm_member_credit_vm>> GetGrid(GridOptions options, int payrollid, int year, int month,
            int userid, Guid adloginid, int locked, int isOpening, int balanceType, string membershipno, bool yesno)
        {
            if (yesno)
            {
               await Get_Salary_Deduction_Function(year, month, userid, adloginid);
            }
            return await CommonGet<fsm_member_credit_vm>.GetGridDataAnyConStr(Connection.fair_con, options, "FSM_TRN_Salary_Deduction_Select",
                "get_grid", "id", payrollid.ToString(), year.ToString(), month.ToString(), membershipno, locked.ToString(), "", isOpening.ToString(), balanceType.ToString());
        }
        #endregion

        #region Private Area
        private fsm_item_select_vm ApproveStatusUpdateFunction(List<InvoiceinfoVm> trnsList, string lockId, decimal balance, int userId)
        {
            trnsList = trnsList.OrderBy(o => o.id).ToList();
            int k = 1;
            string updateTxt = "update FSM_ACC_BalanceHistoryDatas set Locked = 1,LastModifiedBy="
                                + userId + ",LastModifiedOn=GETDATE() where Id =" + lockId + " and Locked = 0 ; ";
            for (int i = 0; i < k; i++)
            {
                InvoiceinfoVm x = trnsList[i];
                x.dueamount = x.transactiontype == 1 ? x.dueamount : -x.dueamount;

                decimal amount = (x.dueamount <= balance ? x.dueamount : balance);
                balance -= amount;

                k = (balance <= 0 ? 1 : (k + 1));

                amount = Math.Abs(amount);
                x.dueamount -= amount;
                x.paidamount += amount;
                updateTxt += ("update FSM_TRN_RequisitionOrTransactionDatas set DueAmount = "
                                + x.dueamount + ",PaidAmount = " + x.paidamount
                                + ",Approval = " + (x.dueamount != 0 ? 0 : 1)
                                + ",LastModifiedBy=" + userId + ",LastModifiedOn=GETDATE() where Id ="
                                + x.id + " and Approval = 0 ; ");
            }
            return new fsm_item_select_vm()
            {
                label = lockId,
                description = updateTxt
            };
        }
        private async Task< Input_Output_Vm> Get_Salary_Deduction_Function(int year, int month, int userid, Guid adloginid)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            var param = new DynamicParameters();
            param.Add("@Year", year);
            param.Add("@Month", month);
            param.Add("@UserId", userid);

            using (var con = new SqlConnection(Connection.fair_con)) {
                await con.OpenAsync();  
                 returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>(
                "FSM_TRN_Salary_Deduction_Insert",
                param,
                commandType: CommandType.StoredProcedure
            );

                returnSms =await _common.Transaction_Log_Function(adloginid, "FSM_ACC_BalanceHistoryDatas", userid, 1, "0", 1);
            };

            return returnSms;         
        }
        #endregion
    }
}
