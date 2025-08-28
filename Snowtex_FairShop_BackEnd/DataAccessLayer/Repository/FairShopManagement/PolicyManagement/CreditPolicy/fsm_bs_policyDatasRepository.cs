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
    public class fsm_bs_policyDatasRepository : Ifsm_bs_policyDatasRepository 
    {
        readonly CommonDataService _common = new CommonDataService();

        #region FillParameter
        private void FillParameter( FSM_BS_PolicyViewModel _dataValue, DynamicParameters param)
        {
            param.Add("@Id", _dataValue.id);
            param.Add("@EffectiveDate", _dataValue.effectiveDate);
            param.Add("@FixedAmount", _dataValue.fixedAmount);
            param.Add("@SalaryPercent", _dataValue.salaryPercent);
            param.Add("@PFYesNo", _dataValue.pFYesNo);
            param.Add("@PFPercent", _dataValue.pFPercent); 
            param.Add("@CategoryId", _dataValue.categoryId); 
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
        public async Task< Input_Output_Vm> AddUpdate(FSM_BS_PolicyViewModel _addDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                string tblName = "FSM_BS_PolicyDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {

                    var param = new DynamicParameters();
                    FillParameter(_addDataValue, param);
                    param.Add("@IsCheck", 1);

                    using (var con = new SqlConnection(Connection.fair_con))
                    {
                        await con.OpenAsync();
                        returnSms =await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_BS_PolicyDatas_Insert", param, commandType: CommandType.StoredProcedure);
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
        public async Task<GridEntity<FSM_BS_PolicyViewModel>> GetGrid(GridOptions options, string param1)
        {
            GridEntity<FSM_BS_PolicyViewModel> queryVar = await CommonGet<FSM_BS_PolicyViewModel>.GetGridDataAnyConStr(Connection.fair_con, options, "FSM_BS_PolicyDatas_Select", "get_grid", "id", param1);
        
            return queryVar;
        }

        #endregion

   

    
    }
}
