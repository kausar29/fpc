using BusinessDataModel.Entities.FairShopManagement;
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

namespace RepositoryLayer.Repository.FairShopManagement.LadgerTransaction
{
    public class fsm_ladgerRepository: Ifsm_LadgerRepository
    {
        readonly CommonDataService _common = new CommonDataService();

        #region FillParameter
        private void FillParameter(PFLadgerDatas _dataValue, DynamicParameters param)
        {

            //var data = ListToDataTable(_dataValue.TypeLadgerDebitCreditDatas);
            param.Add("@Id", _dataValue.Id);
            param.Add("@TransactionDate", _dataValue.TransactionDate);
            //param.Add("@OpeningOrContinue", _dataValue.OpeningOrContinue);
            //param.Add("@Remarks", _dataValue.Remarks);
            //param.Add("@EntryType", _dataValue.EntryType);
            //param.Add("@VoucherNo", _dataValue.VoucherNo);
            //param.Add("@VoucherTypeDataId", _dataValue.VoucherTypeDataId);
            param.Add("@CompanyId", _dataValue.CompanyId); 
            param.Add("@ChequeNumber", _dataValue.ChequeNumber);
            param.Add("@ChequeDate", _dataValue.ChequeDate);
            //param.Add("@EmployeeId", _dataValue.EmployeeId);
            //param.Add("@ContributionTypeId", _dataValue.ContributionTypeId);
           // param.Add("@TypeLadgerDebitCreditDatas", data.AsTableValuedParameter("dbo.TypeLadgerDebitCreditDatas"));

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

        #region AddEdit Operation Date: 13/06/2024 
        public async Task<Input_Output_Vm> AddUpdate(PFLadgerDatas _addDataValue)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm();
            try
            {
                int SaveOption = 1;
                if (_addDataValue.Id > 0)
                {
                    SaveOption = 2;
                }
                string tblName = "PFLadgerDatas";
                returnSms = _common.Check_By_Table_Function(tblName);
                if (returnSms.id > 0)
                {

                    var param = new DynamicParameters();
                    FillParameter(_addDataValue, param);
                    param.Add("@SaveOption", SaveOption);
                    using (var con = new SqlConnection(Connection.fair_con))
                    {
                        await con.OpenAsync();
                        returnSms = await con.QuerySingleOrDefaultAsync<Input_Output_Vm>("spSetPFLadgerDatas", param, commandType: CommandType.StoredProcedure);
                        returnSms = await _common.Transaction_Log_Function(_addDataValue.adloginid.Value, tblName, _addDataValue.userid, returnSms.id, returnSms.result, returnSms.id);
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
        #endregion

        #region

        private readonly int LoadVoucherTypeDatas = 1,
            LoadAccountAssignDatas = 2,
            LoadPFLadgerDatas = 3,
             LoadCompanyDatas = 4;
        public async Task<List<VoucherTypeDatasVM>> GetVoucherTypeDatas()
        {
            var lst = await GetData<VoucherTypeDatasVM>(LoadVoucherTypeDatas, null, null);
            return (lst);
        }
        public async Task<List<fsm_common_info>> GetCompanyNameDatas()
        {
            var lst = await GetData<fsm_common_info>(LoadVoucherTypeDatas, null, null);
            return (lst);
        }


        public async Task<List<AccountAssignDatasVM>> GetAccountAssignDatas(int Id)
        {
            var lst = await GetData<AccountAssignDatasVM>(LoadAccountAssignDatas, Id, null);
            return (lst);
        }
        public async Task<List<LadgerdatasVM>> GetLadgerDatas(string VoucherNo)
        {
            var lst = await GetData<LadgerdatasVM>(LoadPFLadgerDatas, null, VoucherNo);
            return (lst);
        }
        public async Task<List<CompanyData>> GetCompanyData()
        {
            var lst = await GetData<CompanyData>(LoadCompanyDatas, null, null);  
            return (lst);
        }

        #endregion

        private async Task<List<T>> GetData<T>(int callType, int? id, string voucherNo) where T : class, new()
        {

            var param = new DynamicParameters();
            param.Add("@CallType", callType);
            param.Add("@Id", id);
            param.Add("@VoucherNo", voucherNo);
            using (var con = new SqlConnection(Connection.fair_con))
            {
                await con.OpenAsync();
                var result = await con.QueryAsync<T>("spGetPFLadgerDatas", param, commandType: CommandType.StoredProcedure);
                return result.AsList();
            }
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

       
    }
}
