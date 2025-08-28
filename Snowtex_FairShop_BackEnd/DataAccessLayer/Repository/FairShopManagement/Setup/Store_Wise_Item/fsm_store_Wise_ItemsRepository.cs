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

namespace RepositoryLayer.Repository.FairShopManagement.Setup.Store_Wise_Item
{
    public class fsm_store_Wise_ItemsRepository : Ifsm_store_Wise_ItemsRepository
    {
        readonly CommonDataService _common = new CommonDataService();

        #region FillParameter
        private void FillParameter(fsm_store_wise_item _dataValue, DynamicParameters param)
        {
            param.Add("@Id", _dataValue.id);
            param.Add("@SerialNo", _dataValue.serialno);
            param.Add("@ItemId", _dataValue.itemid);
            param.Add("@StoreId", _dataValue.storeid);
            param.Add("@MesurementUnitId", _dataValue.mesurementunitid);
            param.Add("@LocationMappingId", _dataValue.locationmappingid);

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
        public async Task<Input_Output_Vm> AddUpdate(fsm_store_wise_item _addDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                string tblName = "FSM_Store_Wise_ItemDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {
                    var param = new DynamicParameters();
                    FillParameter(_addDataValue, param);
                    param.Add("@IsCheck", 1);
                    using (var con = new SqlConnection(Connection.fair_con))
                    {
                        await con.OpenAsync();
                        returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_Store_Wise_Item_Insert", param, commandType: CommandType.StoredProcedure);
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
        public async Task< GridEntity<fsm_store_wise_item>> GetGrid(GridOptions options, string param1)
        {
            GridEntity<fsm_store_wise_item> queryVar =await CommonGet<fsm_store_wise_item>.GetGridDataAnyConStr(Connection.fair_con, options, "FSM_Store_Wise_Item_Select", "get_grid", "id", param1);
            return queryVar;
        }

        #endregion

        #region GetByID
        public fsm_store_wise_item GetByID(string id)
        {
            return _common.GetList<fsm_store_wise_item>(Connection.fair_con,"FSM_Store_Wise_Item_Select", "get_by_id", id).FirstOrDefault();
        }
        #endregion

        #region Delete

        public async Task<Input_Output_Vm> Delete(fsm_store_wise_item _delDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                string tblName = "FSM_Store_Wise_ItemDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {

                    var param = new DynamicParameters();
                    FillParameter(_delDataValue, param);
                    param.Add("@IsCheck", 0);
                    using (var con = new SqlConnection(Connection.fair_con))
                    {
                        await con.OpenAsync();
                        returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_Store_Wise_Item_Insert", param, commandType: CommandType.StoredProcedure);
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
