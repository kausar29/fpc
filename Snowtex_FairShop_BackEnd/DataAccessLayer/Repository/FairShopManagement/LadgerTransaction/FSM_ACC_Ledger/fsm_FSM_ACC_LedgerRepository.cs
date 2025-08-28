using BusinessDataModel.Entities.FairShopManagement.LadgerTransaction;
using BusinessDataModel.Entities.FairShopManagement.Setup;
using BusinessDataModel.EntityBase;
using DAL.Common;
using Dapper;
using RepositoryLayer.DBConnection;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Reflection;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.FairShopManagement.LadgerTransaction.FSM_ACC_Ledger
{
   public  class fsm_FSM_ACC_LedgerRepository : Ifsm_FSM_ACC_LedgerRepository
    {
        readonly CommonDataService _common = new CommonDataService();

        #region FillParameter
        private void FillParameter(PFLadgerDatas _dataValue, DynamicParameters param) 
        {
            var data = ListToDataTable(_dataValue.Type_FSM_ACC_LedgerDebitCreditData); 
            param.Add("@Id", _dataValue.Id);
            param.Add("@VoucherTypeId", _dataValue.VoucherTypeId);
            param.Add("@StoreId", _dataValue.storeid); 
            param.Add("@CompanyId", _dataValue.CompanyId);
            param.Add("@TransactionDate", _dataValue.TransactionDate);                                   
            param.Add("@IsOpening", _dataValue.IsOpening);
            param.Add("@ChequeNumber", _dataValue.ChequeNumber);
            param.Add("@ChequeDate", _dataValue.ChequeDate);
            param.Add("@Type_FSM_ACC_LedgerDebitCreditDatas", data.AsTableValuedParameter("dbo.Type_FSM_ACC_LedgerDebitCreditDatas"));
            //-------------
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

        #region AddEdit Operation
        public async Task<Input_Output_Vm> AddUpdate(PFLadgerDatas _addDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm(); 
            try
            {
                string tblName = "FSM_ACC_LedgerDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {

                    var param = new DynamicParameters();
                    FillParameter(_addDataValue, param);
                    param.Add("@IsCheck", 1);

                    using (var con = new SqlConnection(Connection.fair_con))
                    {
                        await con.OpenAsync();
                        returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_LGR_ACC_Ledger_Insert", param, commandType: CommandType.StoredProcedure);
                        returnSms = await _common.Transaction_Log_Function(_addDataValue.adloginid.Value, tblName, _addDataValue.userid, returnSms.id, returnSms.result, returnSms.id);
                    };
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
        public async Task<GridEntity<LadgerdatasVM>> GetGrid(GridOptions options, string param1)
        {
            GridEntity<LadgerdatasVM> queryVar = await CommonGet<LadgerdatasVM>.GetGridDataAnyConStr(Connection.fair_con, options, "FSM_LGR_ACC_Ledger_Select", "get_grid", "id", param1);
            return queryVar;
        }

        #endregion

        #region GetByID
        public LadgerdatasVM GetByID(string id)
        {
            return _common.GetList<LadgerdatasVM>(Connection.fair_con, "FSM_ACC_LedgerDatas_Select", "get_by_id", id).FirstOrDefault(); 
                   
        }
        #endregion 
        #region Delete

        public async Task<Input_Output_Vm> Delete(PFLadgerDatas _delDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                string tblName = "FSM_ACC_LedgerDatas"; 
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {

                    var param = new DynamicParameters();
                    FillParameter(_delDataValue, param);
                    param.Add("@IsCheck", 0);


                    using (var con = new SqlConnection(Connection.fair_con))
                    {
                        await con.OpenAsync();
                        returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_ACC_LedgerDatas_Insert", param, commandType: CommandType.StoredProcedure);
                        returnSms = await _common.Transaction_Log_Function(_delDataValue.adloginid.Value, tblName, _delDataValue.userid, returnSms.id, returnSms.result, returnSms.id);
                    };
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

        #region private Function
        private fsm_common_info ResetOperaterNameFunction(fsm_common_info a, string name)
        {
            a.code = name;
            return a;
        }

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

        #region upload ledger Operation
        public async Task<Input_Output_Vm> uploadLedger( FSM_ACC_Ledger_Upload_Model _addDataValue) 
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                string tblName = "FSM_ACC_LedgerDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {
                    var data = ListToDataTable(_addDataValue.uploaddata); 
                    var param = new DynamicParameters();
                    param.Add("@IsCheck", 1);
                    param.Add("@SSOGNO", _addDataValue.ssogno);
                    param.Add("@Comments", _addDataValue.comments);
                    param.Add("@Active", _addDataValue.active);
                    param.Add("@Type_FSM_ACC_Ledger_Upload", data.AsTableValuedParameter("dbo.Type_FSM_ACC_Ledger_Upload"));

                    //Common Security  
                    if (_addDataValue.userid > 0)
                        param.Add("@UserId", _addDataValue.userid);
                    if (_addDataValue.adloginid.HasValue)
                        param.Add("@ADLoginId", _addDataValue.adloginid);

                    using (var con = new SqlConnection(Connection.fair_con)) 
                    {
                        await con.OpenAsync();
                        returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_LGR_ACC_Ledger_Upload", param, commandType: CommandType.StoredProcedure);
                        returnSms = await _common.Transaction_Log_Function(_addDataValue.adloginid.Value, tblName, _addDataValue.userid, returnSms.id, returnSms.result, returnSms.id);
                    };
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
    }
}
