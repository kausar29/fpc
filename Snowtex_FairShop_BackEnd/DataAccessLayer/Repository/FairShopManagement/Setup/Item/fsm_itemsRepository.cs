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

namespace RepositoryLayer.Repository.FairShopManagement.Setup.Item
{
    public class fsm_itemsRepository : Ifsm_itemsRepository
    {
        readonly CommonDataService _common = new CommonDataService();

        #region FillParameter
        private void FillParameter(fsm_common_info _dataValue, DynamicParameters param)
        {
            param.Add("@Id", _dataValue.id);
            param.Add("@Code", _dataValue.code);
            param.Add("@BarCode", _dataValue.barcode);
            param.Add("@ItemName", _dataValue.name);
            param.Add("@ItemBnName", _dataValue.bnname);
            param.Add("@Weight", _dataValue.weight);
            param.Add("@ParentId", _dataValue.parentid);
            param.Add("@SerialNo", _dataValue.serialno);
            param.Add("@ItemSpecification", _dataValue.itemspecification);
            param.Add("@MesurementUnitId", _dataValue.mesurementunitid);
            param.Add("@BrandId", _dataValue.hierarchyid);
            param.Add("@ItemGroupId", _dataValue.itemgroupid.Value);
            param.Add("@IsPolyUsed", _dataValue.debitorcredit);

            param.Add("@SSOGNO", _dataValue.ssogno);
            param.Add("@Comments", _dataValue.comments);
            param.Add("@Active", _dataValue.active);
            param.Add("@isNotBalaceReduce", _dataValue.isNotBalaceReduce);
            param.Add("@isDirectSale", _dataValue.isDirectSale);
            //Common Security
            if (_dataValue.userid > 0)
                param.Add("@UserId", _dataValue.userid);
            if (_dataValue.adloginid.HasValue)
                param.Add("@ADLoginId", _dataValue.adloginid);
        }
        #endregion

        #region AddEdit Operation
        public async Task<Input_Output_Vm> AddUpdate(fsm_common_info _addDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                string tblName = "FSM_BS_ItemDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {

                    var param = new DynamicParameters();
                    FillParameter(_addDataValue, param);
                    param.Add("@IsCheck", 1);
                    using (var con = new SqlConnection(Connection.fair_con))
                    {
                        await con.OpenAsync();
                        returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_BS_Item_Insert", param, commandType: CommandType.StoredProcedure);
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
            GridEntity<fsm_common_info> queryVar = await CommonGet<fsm_common_info>.GetGridDataAnyConStr(Connection.fair_con, options, "FSM_BS_Item_Select", "get_grid", "id", param1);
            return queryVar;
        }

        #endregion

        #region GetByID
        public fsm_common_info GetByID(string id)
        {
            return _common.GetList<fsm_common_info>(Connection.fair_con, "FSM_BS_Item_Select", "get_by_id", id)
                    .FirstOrDefault();
        }
        #endregion

        #region Delete

        public async Task<Input_Output_Vm> Delete(fsm_common_info _delDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                string tblName = "FSM_BS_ItemDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {

                    var param = new DynamicParameters();
                    FillParameter(_delDataValue, param);
                    param.Add("@IsCheck", 0);
                    using (var con = new SqlConnection(Connection.fair_con))
                    {
                        await con.OpenAsync();
                        returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_BS_Item_Insert", param, commandType: CommandType.StoredProcedure);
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


        #region Get Copy To Inventory
        public async Task<int> GetCopyToInventory(int id)
        {
            int cheNo = 0;
            try
            {
                using var con = new SqlConnection(Connection.fair_con);
                var param = new DynamicParameters();
                param.Add("@UserId", id);
                cheNo = await con.QuerySingleOrDefaultAsync<int>("FSM_BS_Item_Copy_To_Inventory_Insert", param, commandType: CommandType.StoredProcedure);
            }
            catch (Exception ex)
            {
                //returnSms.result = ex.Message;
                //throw;
            }
            return cheNo;
        }
        #endregion
    }
}
