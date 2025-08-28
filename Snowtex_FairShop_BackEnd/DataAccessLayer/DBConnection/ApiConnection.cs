using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.Entities.Security;
using BusinessDataModel.Kafka;
using Nancy;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Net.Http.Json;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.DBConnection
{
    public class ApiConnection
    {
        public async Task<int> GetPayrollShortLeaveStatued(string url, long payrollId, int punchType)
        {
            HttpClient client = new HttpClient();
            var response = await client.GetStringAsync(url + "getshortleavegatepasschecking?id=" + payrollId + "&punchType=" + punchType);
            return JsonConvert.DeserializeObject<int>(response);
        }
        public async Task<List<SEC_EmployeeInfoVm>> GetPayrollApiConnectionFunction(string url)
        {
            HttpClient client = new HttpClient();
            var response = await client.GetStringAsync(url);
            return JsonConvert.DeserializeObject<List<SEC_EmployeeInfoVm>>(response);
        }
        public async Task<List<PFCLimitVm>> GetPFApiConnectionFunction(string url)
        {
            HttpClient client = new HttpClient();
            var response = await client.GetStringAsync(url);
            return JsonConvert.DeserializeObject<List<PFCLimitVm>>(response);
        }

        public async Task<APIResponseModel> GetFPCPaidInformation(string url)
        {
            HttpClient client = new HttpClient();
            var Response = await client.GetStringAsync(url);         
            return JsonConvert.DeserializeObject<APIResponseModel>(Response);
        }

        public async Task<List<FSM_GroceryDeductionVm>> PostEmployeeTransferChecking(List<FSM_GroceryDeductionVm> dataList, string url)
        {
            try
            {
                using HttpClient httpClient = new HttpClient();
                var response = await httpClient.PostAsJsonAsync(url + "PostTransferCheckingFromFPC", dataList);

                if (response.IsSuccessStatusCode)
                {
                    var content = await response.Content.ReadAsStringAsync();
                    return JsonConvert.DeserializeObject<List<FSM_GroceryDeductionVm>>(content);
                }
                else
                {
                    dataList = new List<FSM_GroceryDeductionVm> { new FSM_GroceryDeductionVm() { Id = 0 } };
                }
            }
            catch (Exception ex)
            {
                dataList = new List<FSM_GroceryDeductionVm> { new FSM_GroceryDeductionVm() { Id = 0 } };
            }
            return dataList;
        }
        /* public List<FSM_GroceryDeductionBalanceVm> GetSalaryProcessYesNoFunction(fsm_item_select_vm _payrollVm, List<long> empTxt)
         {
             List<FSM_GroceryDeductionBalanceVm> dataList = new List<FSM_GroceryDeductionBalanceVm>();
             if (_payrollVm != null)
             {
                 DateTime nextMonth = DateTime.Today.AddMonths(1);
                 HttpClient client = new HttpClient();
                 var Response = client.GetStringAsync(_payrollVm.mainurl
                                 + _payrollVm.barcode + "getsalaryprocessyesno?year=" + DateTime.Today.Year
                                 + "&month=" + DateTime.Today.Month + "&empTxt=" + SetLongMaxHundredJoin(empTxt, 1)).Result;
                 dataList = (from a in empTxt
                             join b in JsonConvert.DeserializeObject<List<long>>(Response) on a equals b into existVar
                             from b in existVar.DefaultIfEmpty()
                             select b == 0 ? new FSM_GroceryDeductionBalanceVm()
                             {
                                 PayrollId = a,
                                 Year = DateTime.Today.Year,
                                 Month = DateTime.Today.Month
                             }
                             : new FSM_GroceryDeductionBalanceVm()
                             {
                                 PayrollId = a,
                                 Year = nextMonth.Year,
                                 Month = nextMonth.Month,
                                 NextMonth = 1
                             }).ToList();
             }
             return dataList;
         }*/
        private string SetLongMaxHundredJoin(List<long> dataList, int typeNo)
        {
            dataList = dataList ?? new List<long>();
            dataList = typeNo == 0 || (typeNo == 1 && dataList.Count() < 100) ? dataList : new List<long>();
            dataList = dataList.Distinct().ToList();
            return string.Join(",", dataList);
        }
       
        public async Task<FSM_TypeComVm> PostGroceryAutoDeduction(fsm_item_select_vm _payrollVm, List<FSM_GroceryDeductionVm> dataList, string apiAction)
        {
            try
            {
                using HttpClient httpClient = new HttpClient();
                var url = $"{_payrollVm.mainurl}{_payrollVm.barcode}{apiAction}";
                var response = await httpClient.PostAsJsonAsync(url, dataList);

                if (response.IsSuccessStatusCode)
                {
                    var content = await response.Content.ReadAsStringAsync();
                    return JsonConvert.DeserializeObject<FSM_TypeComVm>(content);
                }
                else
                {
                    return new FSM_TypeComVm()
                    {
                        Name = $"Failed with status code {response.StatusCode}"
                    };
                }
            }
            catch (Exception ex)
            {
                return new FSM_TypeComVm()
                {
                    Name = $"Failed with status code {ex.Message}"

                };

            }
        }
     
        public string PostOTPMessageSendEx1(string mobilenumber, string mgsTxt,decimal amount)
        {
            string result = "";
            WebRequest request = null;
            HttpWebResponse response = null;
            try
            {
                String token = "109961539011714988341103396fe6f1b0a8060560cb748eb2d36"; //generate token from the control panel
                String message = System.Uri.EscapeUriString("(SNOWTEX) Dear Customer, Your Fair Price Canteen Order Amount with Processing Cost is "+ (amount+1) + " tk. and OTP is : " + mgsTxt); //do not use single quotation (') in the message to avoid forbidden result
                String url = "http://api.greenweb.com.bd/api.php?token=" + token + "&to=" + mobilenumber
                    + "&message=" + message;
                request = WebRequest.Create(url);

                // Send the 'HttpWebRequest' and wait for response.
                response = (HttpWebResponse)request.GetResponse();
                Stream stream = response.GetResponseStream();
                Encoding ec = System.Text.Encoding.GetEncoding("utf-8");
                StreamReader reader = new
                System.IO.StreamReader(stream, ec);
                result = reader.ReadToEnd();
                //Console.WriteLine(result);
                reader.Close();
                stream.Close();
            }
            catch (Exception exp)
            {
                result = exp.ToString();
            }
            finally
            {
                if (response != null)
                    response.Close();
            }

            return mgsTxt;
        }
        public async Task<string> PostOTPMessageSendByModem(string mobilenumber, string mgsTxt)
        {
            string url = "http://192.168.1.232:202/getMsg/"
                + mobilenumber + "/"
                + ("(SNOWTEX) Dear Customer, Your Fair Price Canteen Order OTP is : " + mgsTxt);
            HttpClient client = new HttpClient();
            var response = await client.GetStringAsync(url);
            return mgsTxt;
        }


    }
}
