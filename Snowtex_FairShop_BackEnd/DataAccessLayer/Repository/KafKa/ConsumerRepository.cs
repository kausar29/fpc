

using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Reflection;
using System.Text;
using System.Threading.Tasks;
using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.Kafka;
using DAL.Common;
using Dapper;
using Newtonsoft.Json;
using RepositoryLayer.DBConnection;

namespace RepositoryLayer.Repository.KafKa
{
    public partial class ConsumerRepository : IConsumerRepository
    {
        private readonly CommonDataService _common = new CommonDataService();

        public async Task<APIResponseModel> GetData(CustomModel objData)
        {
            APIResponseModel res = new APIResponseModel() { IsSuccess = 0 };
            try
            {
                using var con = new SqlConnection(Connection.fair_con);
                if (objData != null && objData.TargetFeature == "FPC-IN-STATUS-DATA")
                {
                    List<long> paidList = JsonConvert.DeserializeObject<List<long>>(objData.Payload);
                    if (paidList.Any())
                    {
                        int index = 0;
                        string queryTxt = _common.SetStringJoin((from a in paidList.GroupBy(g => index++ / 100).ToList()
                                                                 select "update FSM_TRN_RequisitionOrTransactionDatas set PaymentMode=1 where Id IN ("
                                                                            + _common.SetLongJoin(a.ToList()) + ") and PaymentMode=0").ToList(),
                                                                      " ; ");

                        if (!string.IsNullOrEmpty(queryTxt))
                        {
                            await con.ExecuteAsync(queryTxt);
                            res.IsSuccess = 1;
                        }
                    }
                }
               else if (objData != null && objData.TargetFeature == "FPC-PAID-DATA")
                {
                    List<FSM_GroceryDeductionBalanceVm> paidList = JsonConvert.DeserializeObject<List<FSM_GroceryDeductionBalanceVm>>(objData.Payload);
                    if (paidList.Any())
                    {
                        var paidgroupBy = paidList.GroupBy(g => new { g.Year, g.Month }).ToList();
                        string queryTxt = "";
                        foreach (var x in paidgroupBy)
                        {
                            int index = 0;
                            queryTxt += _common.SetStringJoin((from a in x.GroupBy(g => index++ / 100).ToList()
                                                               select "update FSM_TRN_RequisitionOrTransactionDatas set "
                                                                          + "PaidYear=" + x.Key.Year + ",PaidMonth=" + x.Key.Month
                                                                          + ",LastModifiedBy=0,LastModifiedOn=getdate() where Id IN ("
                                                                          + _common.SetLongJoin(a.Select(s => s.Id).ToList()) + ") and PaidMonth=0").ToList(),
                                                                          " ; ");
                            queryTxt += " ; ";
                        }
                        if (!string.IsNullOrEmpty(queryTxt))
                        {
                            await con.ExecuteAsync(queryTxt);
                            res.IsSuccess = 1;
                        }
                    }

                }
            }
            catch (Exception ex)
            {
                res.ErrorCode = "500";
                res.ErrorMessage = ex.Message;

            }
            return res;
        }
        /* private async Task PaymentModeSetForSalaryAsync(List<FSM_GroceryDeductionVm> _goApiDataList, int userId, string updateColumn = "")
         {
             updateColumn = string.IsNullOrEmpty(updateColumn) ? "" : updateColumn;
             using var con = new SqlConnection(Connection.fair_con);
             int index = 0;
             string exQueryTxt =_common.SetStringJoin((from a in _goApiDataList.GroupBy(x => index++ / 100).ToList()
                                                select @"update FSM_TRN_RequisitionOrTransactionDatas
                                                         set PaymentMode=1,PaymentBy="
                                                        + userId + updateColumn + " where Id IN ("
                                                        + _common.SetLongJoin(a.Select(s => s.Id).ToList())
                                                        + ")"
                                                        + (string.IsNullOrEmpty(updateColumn) ? "" : " and PaymentMode=0")).ToList(), " ; ");
             if (!string.IsNullOrEmpty(exQueryTxt))
             {
                 await con.ExecuteAsync(exQueryTxt);
                 //var exsksk = await con.ExecuteAsync(exQueryTxt);
                 //if (exsksk != null)
                 //{
                 //    string dsakjdk = exsksk.ToString();
                 //}
             }
         }*/
    }
}