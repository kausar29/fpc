using BusinessDataModel.Entities.FairShopManagement.LadgerTransaction;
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

namespace RepositoryLayer.Repository.FairShopManagement.LadgerTransaction
{
    public class fsm_voucherTypeWiseAccountDRCRRepository: Ifsm_VoucherTypeWiseAccountDRCRRepository 
    {
        readonly CommonDataService _common = new CommonDataService();
        #region FillParameter
        private void FillParameter(VoucherTypeWiseAccountDRCRData _dataValue, DynamicParameters param)
        {


            param.Add("@Id", _dataValue.Id);
            param.Add("@VoucherTypeDataId", _dataValue.VoucherTypeDataId);
            param.Add("@AccountCodeDataId", _dataValue.AccountCodeDataId);
            param.Add("@DebitCredit", _dataValue.DebitCredit);
            param.Add("@PermitType", _dataValue.PermitType);
            //----------------common---------------------------------- -
            param.Add("@Active", _dataValue.active);
            param.Add("@SSOGNO", _dataValue.ssogno);
            param.Add("@Comments", _dataValue.comments);

            if (_dataValue.userid > 0)
                param.Add("@UserId", _dataValue.userid);
            if (_dataValue.adloginid.HasValue)
                param.Add("@ADLoginId", _dataValue.adloginid);
        }
        #endregion

        #region AddEdit Operation Date: 14/06/2024 
        public async Task< Input_Output_Vm> AddUpdate(VoucherTypeWiseAccountDRCRData _addDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                int SaveOption = 1;
                if (_addDataValue.Id > 0)
                {
                    SaveOption = 2;
                }
                string tblName = "VoucherTypeWiseAccountDRCRDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {
                    using var con = new SqlConnection(Connection.fair_con);
                    var param = new DynamicParameters();
                    FillParameter(_addDataValue, param);
                    param.Add("@SaveOption", SaveOption);
                    returnSms =await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("spSetVoucherTypeWiseAccountDRCRDatas", param, commandType: CommandType.StoredProcedure);
                    returnSms =await _common.Transaction_Log_Function(_addDataValue.adloginid.Value, tblName, _addDataValue.userid, returnSms.id, returnSms.result, returnSms.id);
                }
            }
            catch (Exception ex)
            {
                returnSms.result = ex.Message;
                //throw;
            }
            if (returnSms == null)
            {
                returnSms = new Input_Output_Vm()
                {
                     result = "",
                     id=0
                };
            }

            return returnSms;
        }
        #endregion
        private readonly int LoadVoucherTypeWiseAccountDRCRDatas = 1;
        public async  Task<List<VoucherTypeWiseAccountDRCRDataVM>> GetVoucherTypeWiseAccountDRCRDatas(GridOptions options)
        {
            var lst =await GetData<VoucherTypeWiseAccountDRCRDataVM>(LoadVoucherTypeWiseAccountDRCRDatas, options); 
            return (lst);
        }       

        private async  Task<List<T>> GetData<T>(int CallType, GridOptions? obj) where T : class, new() 
        {
            var _obj = new GridOptions()
            {
                skip = 0,
                take = 15
            };
            if (obj == null)
            {
                obj = _obj;
            }
            using var con = new SqlConnection(Connection.fair_con);
            DynamicParameters param = new DynamicParameters();
            param.Add("@CallType", CallType);
            param.Add("@Perpage", obj.take);
            param.Add("@OffSetvalue", obj.skip); 
            var salesRateVm = await con.QueryAsync<T>("spGetVoucherTypeWiseAccountDRCRDatas", param, commandType: CommandType.StoredProcedure);
            return salesRateVm.AsList();
        }
    }
}
