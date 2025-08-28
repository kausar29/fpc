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

namespace RepositoryLayer.Repository.FairShopManagement.Setup.Store
{
    public class fsm_storesRepository: Ifsm_storesRepository
    {
        readonly CommonDataService _common = new CommonDataService();

        #region FillParameter
        private void FillParameter(fsm_storevm _dataValue, DynamicParameters param)
        {
            param.Add("@Id", _dataValue.id);
            param.Add("@GroupCode", _dataValue.groupcode);
            param.Add("@StoreShortName", _dataValue.storeshortname);
            param.Add("@StoreName", _dataValue.storename);
            param.Add("@StoreBnName", _dataValue.storebnname);
            param.Add("@StoreAddress", _dataValue.storeaddress);
            param.Add("@StoreBnAddress", _dataValue.storebnaddress);
            param.Add("@StoreMobileNo", _dataValue.storemobileno);
            param.Add("@StorePhoneNo", _dataValue.storephoneno);
            param.Add("@StoreEmailID", _dataValue.storeemailid);
            param.Add("@StoreWebSite", _dataValue.storewebsite);
            param.Add("@StoreLogo", _dataValue.storelogo);
           // param.Add("@HierarchyId", _dataValue.hierarchyid);
            param.Add("@ParentId", _dataValue.parentid);
            param.Add("@LockDate", _dataValue.lockdate);
            param.Add("@JointDate", _dataValue.jointdate);
            param.Add("@TerminateDate", _dataValue.terminatedate);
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
        public async Task<Input_Output_Vm> AddUpdate(fsm_storevm _addDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                string tblName = "FSM_BS_StoreDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {

                    var param = new DynamicParameters();
                    FillParameter(_addDataValue, param);
                    param.Add("@IsCheck", 1);
                    using (var con = new SqlConnection(Connection.fair_con))
                    {
                        await con.OpenAsync();
                        returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_BS_Store_Insert", param, commandType: CommandType.StoredProcedure);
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
        public async Task< GridEntity<fsm_storevm>> GetGrid(GridOptions options, string param1)
        {
            GridEntity<fsm_storevm> queryVar =await CommonGet<fsm_storevm>.GetGridDataAnyConStr(Connection.fair_con, options, "FSM_BS_Store_Select", "get_grid", "id", param1);
            return queryVar;
        }

        #endregion

        #region GetByID
        public fsm_storevm GetByID(string id)
        {
            return  _common.GetList<fsm_storevm>(Connection.fair_con,"FSM_BS_Store_Select", "get_by_id", id).FirstOrDefault();
        }
        #endregion

        #region Delete

        public async Task<Input_Output_Vm> Delete(fsm_storevm _delDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                string tblName = "FSM_BS_StoreDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {

                    var param = new DynamicParameters();
                    FillParameter(_delDataValue, param);
                    param.Add("@IsCheck", 0);
                    using (var con = new SqlConnection(Connection.fair_con))
                    {
                        await con.OpenAsync();
                        returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_BS_Store_Insert", param, commandType: CommandType.StoredProcedure);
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
    }
}
