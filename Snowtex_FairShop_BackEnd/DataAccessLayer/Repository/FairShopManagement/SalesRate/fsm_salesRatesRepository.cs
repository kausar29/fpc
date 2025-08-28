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

namespace RepositoryLayer.Repository.FairShopManagement.SalesRate
{
    public class fsm_salesRatesRepository : Ifsm_salesRatesRepository
    {
        readonly CommonDataService _common = new CommonDataService();

        #region FillParameter
        private void FillParameter(fsm_sales_rates _dataValue, DynamicParameters param)
        {
            param.Add("@Id", _dataValue.id);
            param.Add("@ItemId", _dataValue.itemid);
            param.Add("@StoreId", _dataValue.storeid);
            param.Add("@LocationMappingId", _dataValue.locationmappingid);
            param.Add("@EffectiveDate", _dataValue.effectivedate);
            param.Add("@EffectiveTime", _dataValue.effectivetime==null?DateTime.Today.TimeOfDay:_dataValue.effectivetime);
            param.Add("@SalesRate", _dataValue.rate);
            param.Add("@LocalRate", _dataValue.localrate);
            param.Add("@DiscountAmount", _dataValue.discountamount);
            param.Add("@DiscountType", _dataValue.discounttype); // _common.DiscountTypeMode()
            _dataValue.comments = _dataValue.discountamount == 0 ? ""
                                        : ("Discount amount " + _dataValue.discountamount
                                        + " " + _common.DiscountTypeMode().Where(s => s.value == _dataValue.discounttype)
                                        .Select(s => s.label).FirstOrDefault().ToLower());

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
        public async Task< Input_Output_Vm> AddUpdate(fsm_sales_rates _addDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                string tblName = "FSM_SalesRateDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {

                    var param = new DynamicParameters();
                    FillParameter(_addDataValue, param);
                    param.Add("@IsCheck", 1);

                    using (var con = new SqlConnection(Connection.fair_con))
                    {
                        await con.OpenAsync();
                        returnSms =await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_Sales_Rate_Insert", param, commandType: CommandType.StoredProcedure);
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
        public async Task< GridEntity<fsm_sales_rates>> GetGrid(GridOptions options, string param1)
        {
            GridEntity<fsm_sales_rates> queryVar =await CommonGet<fsm_sales_rates>.GetGridDataAnyConStr(Connection.fair_con, options, "FSM_Sales_Rate_Select", "get_grid", "id", param1);
            queryVar.Items = (from a in queryVar.Items
                              join b in _common.DiscountTypeMode() on a.discounttype equals b.value
                              select ResetOperaterNameFunction(a, b.label)).ToList();
            return queryVar;
        }

        #endregion

        #region GetByID
        public fsm_sales_rates GetByID(string id)
        {
            return (from a in _common.GetList<fsm_sales_rates>(Connection.fair_con, "FSM_Sales_Rate_Select", "get_by_id", id).ToList()
                    join b in _common.DiscountTypeMode() on a.discounttype equals b.value
                    select ResetOperaterNameFunction(a, b.label)).FirstOrDefault();
        }
        #endregion

        #region Delete

        public async Task< Input_Output_Vm> Delete(fsm_sales_rates _delDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                string tblName = "FSM_SalesRateDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {

                    var param = new DynamicParameters();
                    FillParameter(_delDataValue, param);
                    param.Add("@IsCheck", 0);

                    using (var con = new SqlConnection(Connection.fair_con))
                    {
                        await con.OpenAsync();
                        returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_Sales_Rate_Insert", param, commandType: CommandType.StoredProcedure);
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
        private fsm_sales_rates ResetOperaterNameFunction(fsm_sales_rates a, string name)
        {
            a.discounttypemode = name;
            return a;
        }
        #endregion
    }
}
