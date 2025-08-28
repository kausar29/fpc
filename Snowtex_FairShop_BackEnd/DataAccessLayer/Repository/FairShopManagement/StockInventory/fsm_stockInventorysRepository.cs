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
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.FairShopManagement.StockInventory
{
    public class fsm_stockInventorysRepository : Ifsm_stockInventorysRepository
    {
        readonly CommonDataService _common = new CommonDataService();
        private readonly ConnectionManager _connectionManager;


        public fsm_stockInventorysRepository(ConnectionManager connectionManager)
        {
            _connectionManager = connectionManager;
         
        }

        #region FillParameter
        private void FillParameter(stock_inventory_vm _dataValue, DynamicParameters param)
        {
            param.Add("@Id", _dataValue.id);
            param.Add("@ItemId", _dataValue.itemid);
            param.Add("@StoreId", _dataValue.storeid);
            param.Add("@LocationMappingId", _dataValue.locationmappingid);
            param.Add("@TransactionDate", _dataValue.transactiondate);
            param.Add("@Quantity", _dataValue.quantity);
            param.Add("@IsOpening", _dataValue.isopening);
            param.Add("@SSOGNO", _dataValue.ssogno);
            param.Add("@Comments", _dataValue.comments);
            param.Add("@Active", _dataValue.active);
            param.Add("@TransactionTypeId", _dataValue.transactiontypeid);
            param.Add("@PurchaseRate", _dataValue.purchaserate);
            param.Add("@inventoryStoreId", _dataValue.inventoryStoreId);
            //Common Security
            if (_dataValue.userid > 0)
                param.Add("@UserId", _dataValue.userid);
            if (_dataValue.adloginid.HasValue)
                param.Add("@ADLoginId", _dataValue.adloginid);
        }
        private void FillQtyLimitParameter(stock_inventory_vm _dataValue, DynamicParameters param, int typeNo = 0)
        {
            param.Add("@Id", _dataValue.id);
            param.Add("@ItemId", _dataValue.itemid);
            param.Add("@StoreId", _dataValue.storeid);
            param.Add("@LocationMappingId", _dataValue.locationmappingid);
            param.Add("@EffectiveDate",DateTime.Today);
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

        #region AddEdit Operation
        public async Task<Input_Output_Vm> AddUpdate(stock_inventory_vm _addDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            string jesonMessage = "[{}]";
            try
            {
                string tblName = "FSM_TRN_InventoryDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {

                    var param = new DynamicParameters();
                    FillParameter(_addDataValue, param);
                    param.Add("@IsCheck", 1);
                    using (var con = new SqlConnection(Connection.fair_con))
                    {
                        returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_Stock_Inventory_Insert", param, commandType: CommandType.StoredProcedure);

                        if (Int64.Parse(returnSms?.result ) > 0 && _addDataValue.transactiontypeid == 5)
                        {
                            jesonMessage = returnSms.jesonMessage;
                            // call api 
                            using (var client = new HttpClient())
                            {
                                var content = new StringContent(jesonMessage, System.Text.Encoding.UTF8, "application/json");

                                var response = await client.PostAsync("http://192.168.1.232:90/api/FPC/returns", content);

                                if (response.IsSuccessStatusCode)
                                {
                                    string result = await response.Content.ReadAsStringAsync();
                                    // Handle success
                                }
                                else
                                {
                                    // Handle error
                                    string error = await response.Content.ReadAsStringAsync();
                                }
                            }
                        }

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
        public async Task< GridEntity<stock_inventory_vm>> GetGrid(GridOptions options, string param1, string param2, int param3)
        {
            var data= await CommonGet<stock_inventory_vm>.GetGridDataAnyConStr(Connection.fair_con, options, "FSM_Stock_Inventory_Select", "get_grid","id", param1, param2, param3.ToString());
            return data;
        }

        #endregion


        #region Set Limit Sales Qty Operation
        public async Task<Input_Output_Vm> SetSalesQuantityLimit(stock_inventory_vm _addDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                string tblName = "FSM_SalesQuantityLimitDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {
                    using var con = new SqlConnection(Connection.fair_con);
                    var param = new DynamicParameters();
                    FillQtyLimitParameter(_addDataValue, param);
                    param.Add("@IsCheck", 1);
                    returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_Set_Sales_Quantity_Limit_Insert", param, commandType: CommandType.StoredProcedure);
                    returnSms =await _common.Transaction_Log_Function(_addDataValue.adloginid.Value, tblName, _addDataValue.userid, returnSms.id, returnSms.result, returnSms.id);
                }
            }
            catch (Exception ex)
            {
                returnSms.result = ex.Message;
                //throw;
            }
            return returnSms;
        }
        public async Task<GridEntity<stock_inventory_vm>> QTYLTGetGrid(GridOptions options, string param1)
        {
            return await CommonGet<stock_inventory_vm>.GetGridDataAnyConStr(Connection.fair_con, options, "FSM_Set_Sales_Quantity_Limit_Select", "get_grid", "id", param1);
        }
        public stock_inventory_vm QTYLTGetByID(string id)
        {
            return _common.GetList<stock_inventory_vm>(Connection.fair_con, "FSM_Set_Sales_Quantity_Limit_Select", "get_by_id", id).FirstOrDefault();
        }
        #endregion

        #region Reset Over Selling Invoice number
        public async Task< Input_Output_Vm> ResetOverSellingQuantity(fsm_approval_status_changed _dataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                if (_dataValue.id > 0)
                {
                    returnSms.id = 10;
                    returnSms.result = "Already stock balanced !!";
                    using var con = new SqlConnection(Connection.fair_con);
                    var param = new DynamicParameters();
                    param.Add("@StoreId", _dataValue.id);

                    List<ItemStockVm> qtyList = con.QueryAsync<ItemStockVm>("FSM_Stock_Over_Selling_Select",
                                                    param, commandType: CommandType.StoredProcedure).Result.ToList();
                    qtyList ??= new List<ItemStockVm>();
                    if (qtyList.Count() > 0)
                    {
                        List<long> requestIdList = new List<long>();
                        int k = 1;
                        for (int i = 0; i < k; i++)
                        {
                            var queryTxt = @"select * from(select b.id, itemid, DistributedQty quantity,
                                       (case when a.DiscountAmount=0 then 0 else (a.DiscountAmount/a.DistributedQty) end) discount,
                                       ROW_NUMBER() over(partition by ItemId order by DistributionDate desc)
                                       ValidNo
                                       from FSM_TRN_RequisitionOrTransactionWiseItemDatas a,
                                       FSM_TRN_RequisitionOrTransactionDatas b
                                       where a.ItemId in ("
                                            + _common.SetIntJoin(qtyList.Select(s => s.ItemId).ToList())
                                            + @") and a.DistributedQty > 0 and a.RequisitionOrTransactionId = b.Id
                                        and b.StoreId = " + _dataValue.id
                                            + @" and b.RequisitionType=0 and b.Completed < 2 and b.Approval=0)v
                                       where v.ValidNo = 1";

                            List<transaction_details_vm> dataList = (from t1 in qtyList
                                                                     join t2 in con.QueryAsync<transaction_details_vm>(queryTxt).Result.ToList() on t1.ItemId equals t2.itemid
                                                                     select ResetStockInventory(t2, t1.Quantity, _dataValue.userid)).ToList();

                            dataList ??= new List<transaction_details_vm>();
                            if (dataList.Count() > 0)
                            {
                                await con.ExecuteAsync(_common.SetStringJoin((from a in dataList select a.itemname).ToList(), " ; "));
                                requestIdList.AddRange((from a in dataList select a.id).ToList());

                                qtyList = (from a in qtyList
                                           join b in dataList on a.ItemId equals b.itemid
                                           select new ItemStockVm() { ItemId = a.ItemId, Quantity = b.salerate })
                                           .Where(s => s.Quantity > 0).ToList();

                                qtyList = qtyList ?? new List<ItemStockVm>();
                            }

                            dataList = new List<transaction_details_vm>();

                            k = qtyList.Count() == 0 ? k : (k + 1);
                        }

                        param = new DynamicParameters();

                        param.Add("@TransactionId", _common.SetLongJoin(requestIdList));
                        param.Add("@UserId", _dataValue.userid);

                        returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_Stock_Over_Selling_Insert",
                            param, commandType: CommandType.StoredProcedure);
                    }
                }
            }
            catch (Exception ex)
            {
                returnSms.result = ex.Message;
                //throw;
            }
            return returnSms;
        }
        private transaction_details_vm ResetStockInventory(transaction_details_vm _valueUpdate, decimal qty, int userId)
        {
            _valueUpdate.requestedqty = (_valueUpdate.quantity <= qty ? _valueUpdate.quantity : qty);

            _valueUpdate.quantity -= _valueUpdate.requestedqty;

            _valueUpdate.itemname = "";

            _valueUpdate.itemname = ("update FSM_TRN_RequisitionOrTransactionWiseItemDatas set DistributedQty = "
                    + _valueUpdate.quantity + ",DiscountAmount = " + (_valueUpdate.discount * _valueUpdate.quantity) + ",LastModifiedBy=" + userId
                    + ",LastModifiedOn=GETDATE() where RequisitionOrTransactionId = " + _valueUpdate.id + " and ItemId = " + _valueUpdate.itemid

                    + " ; update FSM_TRN_InventoryDatas set Quantity = " + _valueUpdate.quantity + ",LastModifiedBy=" + userId
                    + ",LastModifiedOn=GETDATE() where RequisitionId = " + _valueUpdate.id + " and ItemId = " + _valueUpdate.itemid);

            _valueUpdate.salerate = (qty - _valueUpdate.requestedqty);

            return _valueUpdate;
        }

        #endregion
        #region Copy To General Inventory for Stock Add
        public async Task<Input_Output_Vm> CopyToGeneralInventoryStock(int userId)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                returnSms.id = 10;
                returnSms.result = "Already stock balanced !!";
                using var con = new SqlConnection(Connection.fair_con);
                var param = new DynamicParameters();
                param.Add("@UserId", userId);
                returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_Stock_Inventory_Copy_To_General_Inventory_Insert_Temp",
                    param, commandType: CommandType.StoredProcedure);

            }
            catch (Exception ex)
            {
                returnSms.result = ex.Message;
                //throw;
            }
            return returnSms;
        }
        public List<stock_inventory_vm> WaitingStockInventory(string param)
        {
            using var con = new SqlConnection(Connection.fair_con);
            var parm = new DynamicParameters();
            parm.Add("@Desc1", param);
            return con.QueryAsync<stock_inventory_vm>("FSM_Stock_Inventory_Select_For_Waiting_Temp",
                parm, commandType: CommandType.StoredProcedure).Result.ToList();
        }

        public List<stock_inventory_vm> WaitingGroupItemList(string param)
        {
            using var con = new SqlConnection(Connection.fair_con);
            var parm = new DynamicParameters();
            parm.Add("@Desc1", param);
            return con.QueryAsync<stock_inventory_vm>("FSM_Stock_Inventory_Select_Group_Item",
                parm, commandType: CommandType.StoredProcedure).Result.ToList();
        }
        public async Task<Input_Output_Vm> WaitingStockApproved(int itemid, decimal quantity, int storeId, int userid, Guid adloginid, decimal salesrate, decimal localrate)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                string tblName = "FSM_TRN_InventoryDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {
                    var param = new DynamicParameters();
                    param.Add("@itemid", itemid);
                    param.Add("@storeId", storeId);
                    param.Add("@quantity", quantity);
                    param.Add("@SalesRate", salesrate); 
                    param.Add("@LocalRate", localrate);
                    param.Add("@UserId", userid);

                    using (var con = new SqlConnection(Connection.fair_con))
                    {
                        returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_Stock_Inventory_Update_For_Waiting_Temp", param, commandType: CommandType.StoredProcedure);
                        returnSms = await _common.Transaction_Log_Function(adloginid, tblName, userid, 11, returnSms.referid.ToString(), 11); 
                    };
                }
            }
            catch (Exception ex)
            {
                returnSms.id = 8;
                returnSms.result = ex.Message;
                //throw;
            }



            return returnSms;
        }

        
        public async Task<Input_Output_Vm> WaitingStockSpilit( int userid, Guid adloginid, int itemid, decimal rate,int storeid, List<stock_inventory_split_vm> obj)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                var data = _connectionManager.ListToDataTable(obj);   

                string tblName = "FSM_TRN_InventoryDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {
                    var param = new DynamicParameters();

                    param.Add("@itemid", itemid);
                    param.Add("@rate", rate); 
                    param.Add("@storeid", storeid);  
                    param.Add("@stock_inventory_split", data.AsTableValuedParameter("dbo.stock_inventory_split"));  
                    param.Add("@UserId", userid);

                    using (var con = new SqlConnection(Connection.fair_con))
                    {
                        returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("FSM_Stock_Inventory_insert_For_Waiting_stock", param, commandType: CommandType.StoredProcedure); 
                        returnSms = await _common.Transaction_Log_Function(adloginid, tblName, userid, 11, returnSms.referid.ToString(), 11);
                    };
                }
            }
            catch (Exception ex)
            {
                returnSms.id = 8;
                returnSms.result = ex.Message;
                //throw;
            }

            return returnSms;
        }

        #endregion
    }
}
