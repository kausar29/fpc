using BusinessDataModel.Entities.FairShopManagement;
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
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.FairShopManagement.PolicyManagement.VoucherWiseAccDRCRAssign
{
    public class fsm_voucherWiseAccDRCRAssignRepository: Ifsm_voucherWiseAccDRCRAssignRepository
    {
        readonly CommonDataService _common = new CommonDataService();

        #region FillParameter
        private void FillParameter(fsm_common_info _dataValue, DynamicParameters param)
        {
            param.Add("@Id", _dataValue.id);
            param.Add("@VoucherTypeId", _dataValue.parentid);
            param.Add("@AccountCodeId", _dataValue.hierarchyid);
            param.Add("@IsCheckAmount", _dataValue.debitorcredit);
            param.Add("@IsInputPermit", _dataValue.calculatedoperator); 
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
        public async Task< Input_Output_Vm> AddUpdate(fsm_common_info _addDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                string tblName = "FSM_PLC_ACC_VoucherTypeWiseAccountDRCRDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {

                    var param = new DynamicParameters();
                    FillParameter(_addDataValue, param);
                    param.Add("@IsCheck", 1);

                    using (var con = new SqlConnection(Connection.fair_con))
                    {
                        await con.OpenAsync();
                        returnSms =await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_PLC_ACC_VoucherTypeWiseAccountAssign_DRCR_Insert", param, commandType: CommandType.StoredProcedure);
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
        public async Task<GridEntity<fsm_common_info>> GetGrid(GridOptions options, string param1)
        {
            GridEntity<fsm_common_info> queryVar = await CommonGet<fsm_common_info>.GetGridDataAnyConStr(Connection.fair_con, options, "FSM_PLC_ACC_VoucherTypeWiseAccountAssign_DRCR_Select", "get_grid", "id", param1);
            queryVar.Items = (from a in queryVar.Items
                              join b in _common.CheckingAmountCRDR() on a.debitorcredit equals b.value
                              join c in _common.InputPemissionCRDR() on a.calculatedoperator equals c.value
                              select ResetOperaterNameFunction(a, b.label, c.label)).ToList();
            return queryVar;
        }

        #endregion

        #region GetByID
        public fsm_common_info GetByID(string id)
        {
            return (from a in _common.GetList<fsm_common_info>(Connection.fair_con, "FSM_PLC_ACC_VoucherTypeWiseAccountAssign_DRCR_Select", "get_by_id", id)
                    join b in _common.CheckingAmountCRDR() on a.debitorcredit equals b.value
                    join c in _common.InputPemissionCRDR() on a.calculatedoperator equals c.value
                    select ResetOperaterNameFunction(a, b.label, c.label)).FirstOrDefault();
        }
        #endregion 
        #region Delete

        public async Task< Input_Output_Vm> Delete(fsm_common_info _delDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                string tblName = "FSM_PLC_ACC_VoucherTypeWiseAccountDRCRDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {

                    var param = new DynamicParameters();
                    FillParameter(_delDataValue, param);
                    param.Add("@IsCheck", 0);

                    using (var con = new SqlConnection(Connection.fair_con))
                    {
                        await con.OpenAsync();
                        returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_PLC_ACC_VoucherTypeWiseAccountAssign_DRCR_Insert", param, commandType: CommandType.StoredProcedure);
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
        private fsm_common_info ResetOperaterNameFunction(fsm_common_info a, string checkingAmount,string permitInput)
        {
            a.bnshortname = checkingAmount;
            a.calculatedoperatorname = permitInput;
            return a;
        }
        #endregion
    }
}
