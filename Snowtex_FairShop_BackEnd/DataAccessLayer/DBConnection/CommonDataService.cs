using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Diagnostics;
using System.Globalization;
using System.Linq;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using BusinessDataModel.Entities;
using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.Entities.Security;
using BusinessDataModel.EntityBase;
using BusinessDataModel.Kafka;
using Dapper;
using Newtonsoft.Json;
using RepositoryLayer.DBConnection;
using RepositoryLayer.DBConnection.Kafka;

namespace DAL.Common
{
    public class CommonDataService
    {
        SqlDataAdapter da;
        SqlConnection dbConn;
        SqlCommand cmd;
        DataSet ds;
        DataTable dt;
        string ConnectionString = Connection.con;

        public List<T> Select_Data_List_5<T>(string procedureName, string callName, string parm1 = "", string parm2 = "", string parm3 = "", string parm4 = "", string parm5 = "")
        {
            try
            {
                dbConn = new SqlConnection(ConnectionString);
                dbConn.Open();

                cmd = new SqlCommand(procedureName, dbConn);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.Add(new SqlParameter("@CallType", callName));
                cmd.Parameters.Add(new SqlParameter("@param1", parm1));
                cmd.Parameters.Add(new SqlParameter("@param2", parm2));
                cmd.Parameters.Add(new SqlParameter("@param3", parm3));
                cmd.Parameters.Add(new SqlParameter("@param4", parm4));
                cmd.Parameters.Add(new SqlParameter("@param5", parm5));

                da = new SqlDataAdapter(cmd);
                ds = new DataSet();
                da.Fill(ds);
                dbConn.Close();

                dt = ds.Tables[0];
                var dataList = new List<T>();

                if (dt.Rows.Count > 0)
                {
                    dataList = (List<T>)ListConversion.ConvertTo<T>(dt);
                }

                return dataList;
            }
            catch (Exception)
            {
                return null;
            }
        }

        public List<T> Select_Data_List<T>(string procedureName, string callName, string parm1 = "", string parm2 = "", string parm3 = "", string parm4 = "", string parm5 = "", string parm6 = "", string parm7 = "", string parm8 = "", string parm9 = "", string parm10 = "")
        {
            try
            {
                dbConn = new SqlConnection(ConnectionString);
                dbConn.Open();

                cmd = new SqlCommand(procedureName, dbConn);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.Add(new SqlParameter("@CallType", callName));
                cmd.Parameters.Add(new SqlParameter("@Desc1", parm1));
                cmd.Parameters.Add(new SqlParameter("@Desc2", parm2));
                cmd.Parameters.Add(new SqlParameter("@Desc3", parm3));
                cmd.Parameters.Add(new SqlParameter("@Desc4", parm4));
                cmd.Parameters.Add(new SqlParameter("@Desc5", parm5));
                cmd.Parameters.Add(new SqlParameter("@Desc6", parm6));
                cmd.Parameters.Add(new SqlParameter("@Desc7", parm7));
                cmd.Parameters.Add(new SqlParameter("@Desc8", parm8));
                cmd.Parameters.Add(new SqlParameter("@Desc9", parm9));
                cmd.Parameters.Add(new SqlParameter("@Desc10", parm10));

                da = new SqlDataAdapter(cmd);
                ds = new DataSet();
                da.Fill(ds);
                dbConn.Close();

                dt = ds.Tables[0];
                var dataList = new List<T>();

                if (dt.Rows.Count > 0)
                {
                    dataList = (List<T>)ListConversion.ConvertTo<T>(dt);
                }

                return dataList;
            }
            catch (Exception)
            {
                return null;
            }
        }

        public List<T> GetList<T>(string con_String, string ProcedureName, string callName, string parm1 = "", string parm2 = "", string parm3 = "", string parm4 = "", string parm5 = "", string parm6 = "", string parm7 = "", string parm8 = "", string parm9 = "", string parm10 = "")
        {
            try
            {
                dbConn = new SqlConnection(con_String);
                dbConn.Open();

                cmd = new SqlCommand(ProcedureName, dbConn);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.Add(new SqlParameter("@CallType", callName));
                cmd.Parameters.Add(new SqlParameter("@Desc1", parm1));
                cmd.Parameters.Add(new SqlParameter("@Desc2", parm2));
                cmd.Parameters.Add(new SqlParameter("@Desc3", parm3));
                cmd.Parameters.Add(new SqlParameter("@Desc4", parm4));
                cmd.Parameters.Add(new SqlParameter("@Desc5", parm5));
                cmd.Parameters.Add(new SqlParameter("@Desc6", parm6));
                cmd.Parameters.Add(new SqlParameter("@Desc7", parm7));
                cmd.Parameters.Add(new SqlParameter("@Desc8", parm8));
                cmd.Parameters.Add(new SqlParameter("@Desc9", parm9));
                cmd.Parameters.Add(new SqlParameter("@Desc10", parm10));

                da = new SqlDataAdapter(cmd);
                ds = new DataSet();
                da.Fill(ds);
                dbConn.Close();

                dt = ds.Tables[0];
                var dataList = new List<T>();
                if (dt.Rows.Count > 0)
                {
                    dataList = (List<T>)ListConversion.ConvertTo<T>(dt);
                }
                return dataList;
            }
            catch (Exception ex)
            {
                Debug.WriteLine(ex.Message);
                return null;
            }
        }

        #region security database connection
        public Input_Output_Vm Check_By_Table_Function(string tblName)
        {

            Input_Output_Vm queryVm = GetList<Input_Output_Vm>(ConnectionString, "SEC_AD_Table_Check_Select", "", tblName).FirstOrDefault();
            queryVm = queryVm ?? new Input_Output_Vm();
            queryVm.id = queryVm.id == 0 ? -1 : queryVm.id;
            queryVm.result = queryVm.id > 0 ? queryVm.result : "'Please set " + tblName + " data then try to execute it.!!!'";
            return queryVm;
        }

        public async Task<Input_Output_Vm> Transaction_Log_Function(Guid adloginid, string tblName, int userId, int dmlTypeNo, string rowNo, int smsId)
        {
            try
            {
                using (var con_Db = new SqlConnection(ConnectionString))
                {
                    var param = new DynamicParameters();
                    param.Add("@AD_LoginId", adloginid);
                    param.Add("@TblName", tblName);
                    param.Add("@User_Id", userId);
                    param.Add("@DmlTypeNo", dmlTypeNo);
                    param.Add("@RowNo", rowNo);
                    param.Add("@messageId", smsId);

                    await con_Db.OpenAsync();
                    var result = await con_Db.QuerySingleOrDefaultAsync<Input_Output_Vm>(
                        "SEC_AD_Tranaction_Log_Insert",
                        param,
                        commandType: CommandType.StoredProcedure
                    );

                    return result;
                }
            }
            catch (SqlException ex)
            {
                throw new Exception("Error executing stored procedure", ex);
            }
            catch (Exception ex)
            {
                throw new Exception("Unexpected error", ex);
            }
        }

        #endregion

        #region Fair Shop Management
        public string AnyReplaseFunction(string txtStr)
        {
            return string.IsNullOrEmpty(txtStr) ? "" : txtStr.Replace("'", "").Replace(".", "").Replace("-", "");
        }
        public string CheckEmptyUpdateFunction(string columnName, dynamic oldValue, dynamic newValue, int typeNo = 0)
        {
            var r = string.Empty;
            try
            {
                r = oldValue != newValue ? typeNo == 0 ? (columnName + "=" + newValue) : (columnName + "=N'" + newValue + "'") : "";
            }
            catch (Exception ex)
            {
                ex.ToString();
            }
            finally
            {

            }
            return r;
        }
        public string WitoutEmptyFunction(List<string> dataList, string joinTxt = ",")
        {
            dataList = dataList ?? new List<string>();
            dataList = dataList.Where(s => !string.IsNullOrEmpty(s)).ToList();
            return SetStringJoin(dataList, joinTxt);
        }
        public string SetLongJoin(List<long> dataList)
        {
            dataList = dataList.Count() == 0 ? new List<long>() : dataList.Distinct().ToList();
            return string.Join(",", dataList);
        }
        public string SetIntJoin(List<int> dataList)
        {
            dataList = dataList.Count() == 0 ? new List<int>() : dataList.Distinct().ToList();
            return string.Join(",", dataList);
        }
        public string SetStringJoin(List<string> dataList, string preAdd = ",")
        {
            return string.Join(preAdd, dataList);
        }
        public List<CommonDropdownEntity> CalculatedOperator()
        {
            return new List<CommonDropdownEntity>() {
                                                        new CommonDropdownEntity { value = 1, label = "Plus (+)" },
                                                        new CommonDropdownEntity { value = 2, label = "Minus (-)" },
                                                        new CommonDropdownEntity { value = 3, label = "Multiply (*)" },
                                                        new CommonDropdownEntity { value = 4, label = "Divided (/)" }
                                                    };
        }
        public List<CommonDropdownEntity> StockInventoryType()
        {
            return new List<CommonDropdownEntity>() {
                                                        new CommonDropdownEntity { value = 0, label = "Increase Stock (+)" },
                                                        new CommonDropdownEntity { value = 1, label = "Decrease (-)" }
                                                    };
        }
        public List<CommonDropdownEntity> DebitOrCredit()
        {
            return new List<CommonDropdownEntity>() {
                                                        new CommonDropdownEntity { value = 0, label = "Debit" },
                                                        new CommonDropdownEntity { value = 1, label = "Credit"}
                                                    };
        }
        public List<CommonDropdownEntity> CheckingAmountCRDR()
        {
            return new List<CommonDropdownEntity>() {
                                                        new CommonDropdownEntity { value = 0, label = "" },
                                                        new CommonDropdownEntity { value = 1, label = "Debit" },
                                                        new CommonDropdownEntity { value = 2, label = "Credit"}
                                                    };
        }
        public List<CommonDropdownEntity> InputPemissionCRDR()
        {
            return new List<CommonDropdownEntity>() {
                                                        new CommonDropdownEntity { value = -1, label = "" },
                                                        new CommonDropdownEntity { value = 0, label = "Debit Or Credit" },
                                                        new CommonDropdownEntity { value = 1, label = "Only Debit" },
                                                        new CommonDropdownEntity { value = 2, label = "Only Credit"}
                                                    };
        }
        public List<CommonDropdownEntity> DiscountTypeMode()
        {
            return new List<CommonDropdownEntity>() {
                                                        new CommonDropdownEntity { value = 0, label = "Fixed" },
                                                        new CommonDropdownEntity { value = 1, label = "Percent"}
                                                    };
        }
        public List<CommonDropdownEntity> TransactionTypeMode()
        {
            return new List<CommonDropdownEntity>() {
                                                        new CommonDropdownEntity { value = 0, label = "Manual" },
                                                        new CommonDropdownEntity { value = 1, label = "RFID Scanner"},
                                                        new CommonDropdownEntity { value = 2, label = "BarCode Scanner"},
                                                        new CommonDropdownEntity { value = 3, label = "QR Code Scanner"}
                                                    };
        }
        public List<CommonDropdownEntity> RequisitionTypeMode()
        {
            return new List<CommonDropdownEntity>() {
                                                        new CommonDropdownEntity { value = 0, label = "Out of the Company" },
                                                        new CommonDropdownEntity { value = 1, label = "In the Company"}
                                                    };
        }
        public string HexaDecimalToDecimal(string decimalNumber)
        {
            string Value = "";
            if (decimalNumber.Length == 10)
            {
                //string decimalNumber = hexVal;
                int number = int.Parse(decimalNumber);
                string hex = number.ToString("x");
                // 39 zero's + "1"

                int length = 10 - ((char)hex.Length);
                string initValue = new String('0', length) + hex;

                string s = initValue.Substring(initValue.Length - 4);


                string F = initValue.Substring(0, 6);
                string L = initValue.Substring(6, 4);

                string decValue = Convert.ToInt32(F, 16).ToString();
                string decValue2 = Convert.ToInt32(L, 16).ToString();

                int FL = 3 - decValue.Length;
                string initValue1 = new String('0', FL) + decValue;
                int LV = 5 - decValue2.Length;
                string initValue2 = new String('0', LV) + decValue2;
                Value = initValue1 + initValue2;
            }
            return Value;
        }
        public List<fsm_item_select_vm> GenderList()
        {
            List<fsm_item_select_vm> result = new List<fsm_item_select_vm>
            {
                new fsm_item_select_vm { value = 0, label = "",description="", code = "", },
                new fsm_item_select_vm { value = 1, label = "Male",description="পুরুষ", code = "M", },
                new fsm_item_select_vm { value = 2, label = "Female",description="স্ত্রী", code = "F" },
                new fsm_item_select_vm { value = 3, label = "3rd Gender",description="পুরুষ বা স্ত্রী", code = "T" }
            };
            return result;
        }
        public List<fsm_item_select_vm> BloodGroup()
        {
            List<fsm_item_select_vm> result = new List<fsm_item_select_vm>
            {
                new fsm_item_select_vm { value = 0, label = "None" },
                new fsm_item_select_vm { value = 1, label = "A(+)" },
                new fsm_item_select_vm { value = 2, label = "A(-)" },
                new fsm_item_select_vm { value = 3, label = "B(+)" },
                new fsm_item_select_vm { value = 4, label = "B(-)" },
                new fsm_item_select_vm { value = 5, label = "AB(+)" },
                new fsm_item_select_vm { value = 6, label = "AB(-)" },
                new fsm_item_select_vm { value = 7, label = "O(+)" },
                new fsm_item_select_vm { value = 8, label = "O(-)" }
            };
            return result;
        }
        public List<CommonDropdownEntity> YearList(int year = 0)
        {
            List<CommonDropdownEntity> dataList = year == 0 ? new List<CommonDropdownEntity>()
                                                        : new List<CommonDropdownEntity>() {
                                                            new CommonDropdownEntity { value = 0, label = "" }
                                                        };
            year = DateTime.Today.Year + (year > 0 ? 0 : year);
            for (int i = year; i > 2022; i--)
            {
                dataList.Add(new CommonDropdownEntity { value = i, label = i.ToString() });
            }
            return dataList;
        }
        public List<CommonDropdownEntity> MonthList()
        {
            return DateTimeFormatInfo.CurrentInfo.MonthNames
                                                 .Where(p => !string.IsNullOrEmpty(p))
                                                 .Select((item, index) => new CommonDropdownEntity { value = index + 1, label = item }).ToList();
        }
        public string ResetInvoiceNumber(string invoiceNo)
        {
            //return string.IsNullOrEmpty(invoiceNo) || invoiceNo == "null" ? "0" : Convert.ToInt32(Regex.Match(invoiceNo, "\\d+").Value).ToString();
            if (string.IsNullOrEmpty(invoiceNo) || invoiceNo == "null")
            {
                return "0";
            }
            string lastFour = invoiceNo.Length >= 4
                ? invoiceNo.Substring(invoiceNo.Length - 4)
                : invoiceNo;

            int result;
            return int.TryParse(lastFour, out result) ? result.ToString() : "0";
        }
        public List<fsm_item_select_vm> GetFSMCommonSelectByHierarchy(string callType, int parentid, int storeid, int locationid, int salesRateYesNo)
        {
            try
            {
                using var dbConn = new SqlConnection(Connection.fair_con);
                DynamicParameters param = new DynamicParameters();
                param.Add("@CallType", callType);
                param.Add("@ParentId", parentid);
                param.Add("@StoreId", storeid);
                param.Add("@LocationId", locationid);
                // param.Add("@SalesRateYesNo", salesRateYesNo);

                var strQuery = dbConn.QueryMultipleAsync("FSM_TRN_Drop_Down_Select", param, commandType: CommandType.StoredProcedure).Result;
                fsm_item_select_vm powerInfo = strQuery.Read<fsm_item_select_vm>().FirstOrDefault();
                List<fsm_item_select_vm> dataList = strQuery.Read<fsm_item_select_vm>().ToList();

                dataList = dataList ?? new List<fsm_item_select_vm>();

                dataList = callType.ToLower() == "store"
                            && storeid > 0
                            && dataList.Count(s => s.storeid == storeid
                            && s.locationid == locationid) > 0
                                    ? Find_Item_Child_Parent_Function(dataList, parentid, powerInfo.serialno, storeid, locationid)
                                    : dataList;

                dataList = parentid == -1 && dataList.Count() > 0 ? Find_Child_Function(dataList, parentid <= 0 ? 0 : parentid, powerInfo.serialno) : dataList;

                dataList.Add(new fsm_item_select_vm { value = 0, label = "", description = "" });
                return salesRateYesNo == 0 ? dataList : dataList.Where(s => s.salerateyesno > 0).ToList();
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
        }
        private List<fsm_item_select_vm> Find_Item_Child_Parent_Function(List<fsm_item_select_vm> dataList, int parentid, int powerNumber, int storeid, int locationid)
        {
            List<fsm_item_select_vm> finalList = dataList.Where(s => s.storeid == storeid && s.locationid == locationid).ToList();
            List<fsm_item_select_vm> parentList = finalList;

            for (int i = 1; i <= powerNumber; ++i)
            {
                parentList = (from a in parentList
                              join b in dataList on a.parentid equals b.value
                              select b).ToList();

                parentList = parentList ?? new List<fsm_item_select_vm>();
                finalList = AddListRowDataFunction(finalList, parentList);
                i = parentList.Count() == 0 ? powerNumber : i;
            }
            dataList = dataList.GroupBy(g => g.value).Select(s => s.FirstOrDefault()).ToList();
            dataList = new List<fsm_item_select_vm>();
            return finalList;
        }
        private List<fsm_item_select_vm> Find_Child_Function(List<fsm_item_select_vm> dataList, int parentid, int powerNumber)
        {
            List<fsm_item_select_vm> finalList = new List<fsm_item_select_vm>();
            List<fsm_item_select_vm> parentList = dataList.Where(s => s.parentid == parentid).ToList();

            for (int i = 1; i <= powerNumber; ++i)
            {
                finalList = AddListRowDataFunction(finalList, (from a in parentList
                                                               join b in dataList on a.value equals b.parentid into existVar
                                                               from b in existVar.DefaultIfEmpty()
                                                               where b == null
                                                               select a).ToList());
                parentList = (from a in parentList
                              join b in dataList on a.value equals b.parentid
                              select b).ToList();
                parentList = parentList ?? new List<fsm_item_select_vm>();
                i = parentList.Count() == 0 ? powerNumber : i;
            }
            dataList = new List<fsm_item_select_vm>();
            return finalList;
        }
        public List<fsm_item_select_vm> AddListRowDataFunction(List<fsm_item_select_vm> x, List<fsm_item_select_vm> y)
        {
            x.AddRange(y);
            return x;
        }



        #endregion
        #region One Time Password (OTP)
        private string[] saAllowedCharacters = { "1", "2", "3", "4", "5", "6", "7", "8", "9", "0" };
        public string GenerateRandomOTP(int iOTPLength)

        {

            string sOTP = String.Empty;

            string sTempChars = String.Empty;

            Random rand = new Random();

            for (int i = 0; i < iOTPLength; i++)

            {

                int p = rand.Next(0, saAllowedCharacters.Length);

                sTempChars = saAllowedCharacters[rand.Next(0, saAllowedCharacters.Length)];

                sOTP += sTempChars;

            }

            return sOTP;

        }
        #endregion
        #region All Payroll Information Reset
        public List<fsm_item_select_vm> GetDropDownPayroll(int id)
        {
            List<fsm_item_select_vm> dataList = id == 0 ? new List<fsm_item_select_vm>(){
                                                                new fsm_item_select_vm { value = 0,
                                                                    label = "",
                                                                    description = "", barcode = "",
                                                                    code = "" } }
                                                        : new List<fsm_item_select_vm>();
            dataList.AddRange(GetList<fsm_item_select_vm>(Connection.master_con, "SEC_DropDown_Select_Common", "get_payroll", id > 0 ? id.ToString() : ""));
            return dataList;
        }
        #region Employee Information
        public async Task<string> CreateUpdateAllEmployee(fsm_item_select_vm _dataValue,int decreaseDays=0)
        {
            string returnCode = "";
            try
            {


                //  List< FSM_BS_PolicyDatasViewModel> policyData = (await con.QueryAsync<FSM_BS_PolicyDatasViewModel>("FSM_CreditLimit_Policy_Select", commandType: CommandType.StoredProcedure)).ToList();


                List<SEC_EmployeeInfoVm> employeeList = await new ApiConnection().GetPayrollApiConnectionFunction(_dataValue.mainurl +
                    _dataValue.barcode + "getfpcemployeeinformation?salaryheadId=10&code=" + _dataValue.code + "&decreaseDays=" + decreaseDays);

                employeeList = employeeList ?? new List<SEC_EmployeeInfoVm>();
                returnCode = employeeList.Count() == 0 ? "No found data" : "Already Existed";
                //   employeeList = employeeList.Where(s => s.EmployeeID == "09010013650").ToList();
                if (employeeList.Count() > 0)
                {
                    using (var con = new SqlConnection(Connection.master_con))
                    {
                        await BasicInformationInsert(employeeList, con, _dataValue.id);

                        var basicList = await con.QueryAsync<CommonDropdownEntity>("FSM_Basic_Information_Select",
                                                                      commandType: CommandType.StoredProcedure);

                        List<FSM_BS_PolicyDatasViewModel> policyList = (await con.QueryAsync<FSM_BS_PolicyDatasViewModel>("FSM_CreditLimit_Policy_Select",
                                                                        commandType: CommandType.StoredProcedure)).ToList();
                        policyList = policyList ?? new List<FSM_BS_PolicyDatasViewModel>();

                        FSM_BS_PolicyDatasViewModel singlePolicyVm = policyList.Where(s => s.CategoryId == 0).FirstOrDefault();
                        singlePolicyVm = singlePolicyVm ?? new FSM_BS_PolicyDatasViewModel();
                        policyList = policyList.Where(s => s.CategoryId > 0).ToList();
                        policyList = policyList ?? new List<FSM_BS_PolicyDatasViewModel>();

                        #region PF Function
                        List<PFCLimitVm> pfAmountList = new List<PFCLimitVm>();

                        List<fsm_item_select_vm> pfConnectList = string.IsNullOrEmpty(_dataValue.code) ? new List<fsm_item_select_vm>()
                                                                : GetList<fsm_item_select_vm>(Connection.master_con, "SEC_DropDown_Select_Common", "get_pf", _dataValue.code).ToList();
                        foreach (var x in pfConnectList)
                        {
                            pfAmountList.AddRange(await new ApiConnection().GetPFApiConnectionFunction(x.mainurl + x.barcode + "getfpclimitamount"));
                        }

                        #endregion

                        employeeList = (from a in await Reset_EmployeeFunction(employeeList, basicList.ToList())
                                        join b in policyList on a.CategoryId equals b.CategoryId into existVar
                                        join c in pfAmountList on a.EmployeeID equals c.CardNo into existPF
                                        from b in existVar.DefaultIfEmpty()
                                        from c in existPF.DefaultIfEmpty()
                                        select ResetCreditLimitEmployee(a, b == null ? singlePolicyVm : b, c == null ? 0 : c.CreditLimit)).ToList();

                        //    employeeList= employeeList.Where(s=>s.EmployeeID== "010602005").ToList();

                        List<Emp_EmployeeData> empFindList = con.QueryAsync<Emp_EmployeeData>("select * from EMP_EmployeeDatas where PayrollConnectId = " + _dataValue.value).Result.ToList();
                        if (empFindList.Count() > 0)
                        {
                            //empFindList=empFindList.Where(s => s.EmployeeID == "04011145437").ToList();
                            #region Active Person Update Function
                            List<fsm_approval_status_changed> updateList = (from a in employeeList
                                                                            join b in empFindList on a.EmployeeID equals b.EmployeeID
                                                                            where a.Id == b.PayrollId
                                                                            select new fsm_approval_status_changed()
                                                                            {
                                                                                id = b.Id,
                                                                                comments = WitoutEmptyFunction(new List<string>{
                                                                                           CheckEmptyUpdateFunction("PunchCardNo",b.PunchCardNo,a.PunchCardNo,1),
                                                                                           CheckEmptyUpdateFunction("EmployeeName",b.EmployeeName,a.EmployeeName,1),
                                                                                           CheckEmptyUpdateFunction("EmployeeBnName",b.EmployeeBnName,a.EmployeeBnName,1),
                                                                                           CheckEmptyUpdateFunction("NationalID",b.NationalID,a.NationalID,1),
                                                                                           CheckEmptyUpdateFunction("BioRegistrationNo",b.BioRegistrationNo,a.BioRegistrationNo,1),
                                                                                           CheckEmptyUpdateFunction("Doj",b.Doj,a.Doj,1),
                                                                                           CheckEmptyUpdateFunction("Dob",b.Dob,a.Dob,1),
                                                                                           CheckEmptyUpdateFunction("Dos",b.Dos,a.Dos,1),
                                                                                           CheckEmptyUpdateFunction("Photo",b.Photo,a.Photo,1),
                                                                                           CheckEmptyUpdateFunction("ManualID",b.ManualID,a.ManualID,1),
                                                                                           CheckEmptyUpdateFunction("AccountNo",b.AccountNo,a.AccountNo,1),

                                                                                           CheckEmptyUpdateFunction("CardNumber",b.CardNumber,a.CardNumber,1),
                                                                                           CheckEmptyUpdateFunction("TinNumber",b.TinNumber,a.TinNumber,1),

                                                                                            CheckEmptyUpdateFunction("MobileNo",b.MobileNo,a.MobileNo,1),
                                                                                            CheckEmptyUpdateFunction("EmergencyMobileNo",b.EmergencyMobileNo,a.EmergencyMobileNo,1),
                                                                                            CheckEmptyUpdateFunction("FamilyMobileNo",b.FamilyMobileNo,a.FamilyMobileNo,1),
                                                                                            CheckEmptyUpdateFunction("PhoneNo",b.PhoneNo,a.PhoneNo,1),
                                                                                            CheckEmptyUpdateFunction("EmailID",b.EmailID,a.EmailID,1),

                                                                                            CheckEmptyUpdateFunction("BloodGroup",b.BloodGroup,a.BloodGroupId),
                                                                                            CheckEmptyUpdateFunction("Gender",b.Gender,a.GenderId),
                                                                                            CheckEmptyUpdateFunction("Active",b.Active,1),
                                                                                            CheckEmptyUpdateFunction("TaxYesNo",b.TaxYesNo,a.TaxYesNo),
                                                                                         //   CheckEmptyUpdateFunction("SalaryYesNo",b.SalaryYesNo,a.SalaryYesNo),
                                                                                            CheckEmptyUpdateFunction("Amount",b.Amount,a.Amount),

                                                                                            CheckEmptyUpdateFunction("DesignationId",b.DesignationId,a.DesignationId),
                                                                                            CheckEmptyUpdateFunction("CategoryId",b.CategoryId,a.CategoryId),
                                                                                            CheckEmptyUpdateFunction("GradeId",b.GradeId,a.GradeId),
                                                                                            CheckEmptyUpdateFunction("BankId",b.BankId,a.BankId),
                                                                                            CheckEmptyUpdateFunction("CompanyId",b.CompanyId,a.CompanyId),
                                                                                            CheckEmptyUpdateFunction("UnitId",b.UnitId,a.UnitId),
                                                                                            CheckEmptyUpdateFunction("DepartmentId",b.DepartmentId,a.DepartmentId),
                                                                                            CheckEmptyUpdateFunction("SectionId",b.SectionId,a.SectionId),
                                                                                            CheckEmptyUpdateFunction("SubSectionId",b.SubSectionId,a.SubSectionId),
                                                                                            CheckEmptyUpdateFunction("FloorId",b.FloorId,a.FloorId),
                                                                                            CheckEmptyUpdateFunction("LineId",b.LineId,a.LineId),

                                                                                           CheckEmptyUpdateFunction("InTime",b.InTime,a.InTime.TimeOfDay,1),
                                                                                           CheckEmptyUpdateFunction("LunchInTime",b.LunchInTime,a.LunchInTime.TimeOfDay,1),
                                                                                           CheckEmptyUpdateFunction("LunchOutTime",b.LunchOutTime,a.LunchOutTime.TimeOfDay,1),
                                                                                           CheckEmptyUpdateFunction("OutTime",b.OutTime,a.OutTime.TimeOfDay,1)

                                                                            })
                                                                            }).Where(s => !string.IsNullOrEmpty(s.comments)).ToList();
                            if (updateList.Count() > 0)
                            {
                                int f = 0;
                                var empQuery = updateList.GroupBy(x => f++ / 1000).ToList();
                                foreach (var e in empQuery)
                                {
                                    string queryTxt = SetStringJoin((from a in e.ToList()
                                                                     select "update EMP_EmployeeDatas set "
                                                                     + a.comments + ",LastModifiedBy=" + _dataValue.id
                                                                     + ",LastModifiedOn=getdate() where Id=" + a.id).ToList(), " ; ");
                                    await con.ExecuteAsync(queryTxt);
                                    returnCode = "Success";
                                }
                            }
                            #endregion
                            int index = 0;
                            #region This System Active but Payroll Inactive
                            updateList = new List<fsm_approval_status_changed>();
                            List<long> existEmpList = (from a in empFindList.Where(s => s.Active == 1).ToList()
                                                       join b in employeeList on a.EmployeeID equals b.EmployeeID into existVar
                                                       from b in existVar.DefaultIfEmpty()
                                                       where b == null
                                                       select a.Id).ToList();
                            existEmpList ??= new List<long>();
                            if (existEmpList.Count() > 0)
                            {
                                string queryTxt = SetStringJoin((from a in existEmpList.GroupBy(g => index++ / 100).ToList()
                                                                 select "update EMP_EmployeeDatas set Active=0,LastModifiedBy=" + _dataValue.id
                                                                 + ",LastModifiedOn=getdate() where PayrollConnectId="
                                                                 + _dataValue.value + " and Id IN (" + SetLongJoin(a.ToList()) + ")").ToList(), " ; ");

                                await con.ExecuteAsync(queryTxt);
                                returnCode = "Success";
                            }
                            #endregion

                            employeeList = (from a in employeeList
                                            join b in empFindList on a.EmployeeID equals b.EmployeeID into existVarEmp
                                            from b in existVarEmp.DefaultIfEmpty()
                                            where b == null
                                            select a).ToList();
                            empFindList = new List<Emp_EmployeeData>();
                        }
                        if (employeeList.Count() > 0)
                        {
                            returnCode = SaveEmployeeFunction(employeeList, con, _dataValue);
                        }
                        returnCode = _dataValue.serialno == 1 ? await InsertMemberShipIDFunction(_dataValue.id) : returnCode;
                        returnCode = _dataValue.salerateyesno == 1 ? await InsertUserFunction(_dataValue.id) : returnCode;
                    }
                }
            }
            catch (Exception ex)
            {
                //throw ex;
                returnCode = ex.Message;
            }
            return returnCode;
        }
        #region Private Function
        private async Task<string> BasicInformationInsert(List<SEC_EmployeeInfoVm> employeeList, SqlConnection con, int userId)
        {
            DynamicParameters param = new DynamicParameters();
            param.Add("@UserId", userId);
            param.Add("@Designations", employeeList.Count(s => !string.IsNullOrEmpty(s.Designation)) > 0 ? SetStringJoin(employeeList.Where(s => !string.IsNullOrEmpty(s.Designation))
                                                                                                                                             .Select(s => s.Designation.Trim()).Distinct().ToList())
                                                                                               : "");
            param.Add("@Categorys", employeeList.Count(s => !string.IsNullOrEmpty(s.Category)) > 0 ? SetStringJoin(employeeList.Where(s => !string.IsNullOrEmpty(s.Category))
                                                                                                                                        .Select(s => s.Category.Trim()).Distinct().ToList())
                                                                                               : "");
            param.Add("@Grades", employeeList.Count(s => !string.IsNullOrEmpty(s.Grade)) > 0 ? SetStringJoin(employeeList.Where(s => !string.IsNullOrEmpty(s.Grade))
                                                                                                                                 .Select(s => s.Grade.Trim()).Distinct().ToList())
                                                                                               : "");
            param.Add("@Units", employeeList.Count(s => !string.IsNullOrEmpty(s.Unit)) > 0 ? SetStringJoin(employeeList.Where(s => !string.IsNullOrEmpty(s.Unit))
                                                                                                                                .Select(s => s.Unit.Trim()).Distinct().ToList())
                                                                                               : "");
            param.Add("@Departments", employeeList.Count(s => !string.IsNullOrEmpty(s.Department)) > 0 ? SetStringJoin(employeeList.Where(s => !string.IsNullOrEmpty(s.Department))
                                                                                                                                           .Select(s => s.Department.Trim()).Distinct().ToList())
                                                                                               : "");
            param.Add("@Sections", employeeList.Count(s => !string.IsNullOrEmpty(s.Section)) > 0 ? SetStringJoin(employeeList.Where(s => !string.IsNullOrEmpty(s.Section))
                                                                                                                                     .Select(s => s.Section.Trim()).Distinct().ToList())
                                                                                               : "");
            param.Add("@SubSections", employeeList.Count(s => !string.IsNullOrEmpty(s.SubSection)) > 0 ? SetStringJoin(employeeList.Where(s => !string.IsNullOrEmpty(s.SubSection))
                                                                                                                                            .Select(s => s.SubSection.Trim()).Distinct().ToList())
                                                                                               : "");
            param.Add("@Floors", employeeList.Count(s => !string.IsNullOrEmpty(s.Floor)) > 0 ? SetStringJoin(employeeList.Where(s => !string.IsNullOrEmpty(s.Floor))
                .Select(s => s.Floor.Trim()).Distinct().ToList())
                                                                                               : "");
            param.Add("@Lines", employeeList.Count(s => !string.IsNullOrEmpty(s.Line)) > 0 ? SetStringJoin(employeeList.Where(s => !string.IsNullOrEmpty(s.Line))
                                                                                                                                .Select(s => s.Line.Trim()).Distinct().ToList())
                                                                                               : "");
            param.Add("@Banks", employeeList.Count(s => !string.IsNullOrEmpty(s.BankName)) > 0 ? SetStringJoin(employeeList.Where(s => !string.IsNullOrEmpty(s.BankName))
                                                                                                                                    .Select(s => s.BankName.Trim()).Distinct().ToList())
                                                                                               : "");

            return await con.QuerySingleOrDefaultAsync<string>("FSM_Basic_Information_Insert", param, commandType: CommandType.StoredProcedure);
        }

        private async Task<List<SEC_EmployeeInfoVm>> Reset_EmployeeFunction(List<SEC_EmployeeInfoVm> employeeList, List<CommonDropdownEntity> basicList)
        {
            var genderList = GenderList();
            var bloodGroupList = BloodGroup();

            var data = employeeList.Select(a =>
            {
                var gender = genderList.FirstOrDefault(b => b.label == a.Gender)?.value ?? 0;
                var bloodGroup = bloodGroupList.FirstOrDefault(c => c.label == a.BloodGroup)?.value ?? 0;
                var designation = basicList.FirstOrDefault(t1 => t1.masterid == 1 && t1.label == a.Designation)?.value ?? 0;
                var category = basicList.FirstOrDefault(t2 => t2.masterid == 2 && t2.label == a.Category)?.value ?? 0;
                var grade = basicList.FirstOrDefault(t3 => t3.masterid == 3 && t3.label == a.Grade)?.value ?? 0;
                var bankName = basicList.FirstOrDefault(t4 => t4.masterid == 4 && t4.label == a.BankName)?.value ?? 0;
                var companyCode = basicList.FirstOrDefault(t5 => t5.masterid == 5 && t5.label == a.CompanyCode)?.value ?? 0;
                var unit = basicList.FirstOrDefault(t6 => t6.masterid == 6 && t6.label == a.Unit)?.value ?? 0;
                var department = basicList.FirstOrDefault(t7 => t7.masterid == 7 && t7.label == a.Department)?.value ?? 0;
                var section = basicList.FirstOrDefault(t8 => t8.masterid == 8 && t8.label == a.Section)?.value ?? 0;
                var subSection = basicList.FirstOrDefault(t9 => t9.masterid == 9 && t9.label == a.SubSection)?.value ?? 0;
                var floor = basicList.FirstOrDefault(t10 => t10.masterid == 10 && t10.label == a.Floor)?.value ?? 0;
                var line = basicList.FirstOrDefault(t11 => t11.masterid == 11 && t11.label == a.Line)?.value ?? 0;

                return FillParameterAllEmployee(a, gender, bloodGroup, designation, category, grade, bankName, companyCode, unit, department, section, subSection, floor, line);
            }).ToList();

            return await Task.FromResult(data);
        }

        //private List<SEC_EmployeeInfoVm> Reset_EmployeeFunction(List<SEC_EmployeeInfoVm> employeeList, List<CommonDropdownEntity> basicList)
        //{
        //    return (from a in employeeList
        //            join b in GenderList() on a.Gender equals b.label
        //            join c in BloodGroup() on a.BloodGroup equals c.label
        //            join t1 in basicList.Where(s => s.masterid == 1).ToList() on a.Designation equals t1.label into existVar1
        //            join t2 in basicList.Where(s => s.masterid == 2).ToList() on a.Category equals t2.label into existVar2
        //            join t3 in basicList.Where(s => s.masterid == 3).ToList() on a.Grade equals t3.label into existVar3
        //            join t4 in basicList.Where(s => s.masterid == 4).ToList() on a.BankName equals t4.label into existVar4
        //            join t5 in basicList.Where(s => s.masterid == 5).ToList() on a.CompanyCode equals t5.label into existVar5
        //            join t6 in basicList.Where(s => s.masterid == 6).ToList() on a.Unit equals t6.label into existVar6
        //            join t7 in basicList.Where(s => s.masterid == 7).ToList() on a.Department equals t7.label into existVar7
        //            join t8 in basicList.Where(s => s.masterid == 8).ToList() on a.Section equals t8.label into existVar8
        //            join t9 in basicList.Where(s => s.masterid == 9).ToList() on a.SubSection equals t9.label into existVar9
        //            join t10 in basicList.Where(s => s.masterid == 10).ToList() on a.Floor equals t10.label into existVar10
        //            join t11 in basicList.Where(s => s.masterid == 11).ToList() on a.Line equals t11.label into existVar11
        //            from t1 in existVar1.DefaultIfEmpty()
        //            from t2 in existVar2.DefaultIfEmpty()
        //            from t3 in existVar3.DefaultIfEmpty()
        //            from t4 in existVar4.DefaultIfEmpty()
        //            from t5 in existVar5.DefaultIfEmpty()
        //            from t6 in existVar6.DefaultIfEmpty()
        //            from t7 in existVar7.DefaultIfEmpty()
        //            from t8 in existVar8.DefaultIfEmpty()
        //            from t9 in existVar9.DefaultIfEmpty()
        //            from t10 in existVar10.DefaultIfEmpty()
        //            from t11 in existVar11.DefaultIfEmpty()
        //            select FillParameterAllEmployee(a, b.value, c.value, t1 == null ? 0 : t1.value, t2 == null ? 0 : t2.value, t3 == null ? 0 : t3.value,
        //            t4 == null ? 0 : t4.value, t5 == null ? 0 : t5.value, t6 == null ? 0 : t6.value, t7 == null ? 0 : t7.value, t8 == null ? 0 : t8.value,
        //            t9 == null ? 0 : t9.value, t10 == null ? 0 : t10.value, t11 == null ? 0 : t11.value)).ToList();

        //}
        private SEC_EmployeeInfoVm FillParameterAllEmployee(SEC_EmployeeInfoVm emp, int gender, int bloodGroup, int desingationId, int categoryId,
                        int gradeId, int bankId, int companyId, int unitId, int departmentId, int sectionId, int subSectionId, int floorId, int lineId)
        {
            emp.EmployeeName = AnyReplaseFunction(emp.EmployeeName);
            emp.EmployeeBnName = AnyReplaseFunction(emp.EmployeeBnName);
            emp.NationalID = AnyReplaseFunction(emp.NationalID);

            emp.AccountNo = AnyReplaseFunction(emp.AccountNo);
            emp.CardNumber = AnyReplaseFunction(emp.CardNumber);
            emp.TinNumber = AnyReplaseFunction(emp.TinNumber);

            emp.MobileNo = AnyReplaseFunction(emp.MobileNo);
            emp.EmergencyMobileNo = AnyReplaseFunction(emp.EmergencyMobileNo);
            emp.FamilyMobileNo = AnyReplaseFunction(emp.FamilyMobileNo);
            emp.PhoneNo = AnyReplaseFunction(emp.PhoneNo);
            emp.EmailID = AnyReplaseFunction(emp.EmailID);

            emp.Amount = Math.Round(emp.Amount, 0);
            emp.GenderId = gender;
            emp.BloodGroupId = bloodGroup;
            emp.DesignationId = desingationId;
            emp.CategoryId = categoryId;
            emp.GradeId = gradeId;
            emp.BankId = bankId;
            emp.CompanyId = companyId;
            emp.UnitId = unitId;
            emp.DepartmentId = departmentId;
            emp.SectionId = sectionId;
            emp.SubSectionId = subSectionId;
            emp.FloorId = floorId;
            emp.LineId = lineId;
            return emp;

        }
        private SEC_EmployeeInfoVm ResetCreditLimitEmployee(SEC_EmployeeInfoVm emp, FSM_BS_PolicyDatasViewModel policyVm, decimal pfAmount)
        {
            emp.ManualID = emp.ManualID == emp.EmployeeID ? "" : emp.ManualID;
            emp.Amount = new List<decimal> {  new List<decimal> { policyVm.FixedAmount,
                                            policyVm.Id>0 && emp.Amount>0 ? ((policyVm.SalaryPercent / 100) * emp.Amount):0}.Min(),
                new List<decimal> { policyVm.FixedAmount,
                policyVm.Id > 0 && pfAmount > 0 && policyVm.PFYesNo == 1 ? (pfAmount * policyVm.PFPercent / 100) : 0 }.Min() }.Max();

            return emp;
        }
        private string SaveEmployeeFunction(List<SEC_EmployeeInfoVm> employeeList, SqlConnection con, fsm_item_select_vm _dataVm)
        {

            List<Emp_EmployeeData> dtList = (from a in employeeList
                                             select new Emp_EmployeeData()
                                             {
                                                 Id = a.Id,
                                                 EmployeeID = a.EmployeeID,
                                                 PunchCardNo = a.PunchCardNo,
                                                 EmployeeName = a.EmployeeName,
                                                 EmployeeBnName = a.EmployeeBnName,
                                                 NationalID = a.NationalID,
                                                 BioRegistrationNo = a.BioRegistrationNo,
                                                 Doj = a.Doj,
                                                 Dob = a.Dob,
                                                 Dos = a.Dos,
                                                 BloodGroup = a.BloodGroupId,
                                                 Gender = a.GenderId,
                                                 Weekend = 0,
                                                 Photo = a.Photo,
                                                 ManualID = a.ManualID,

                                                 BankId = a.BankId,
                                                 AccountNo = a.AccountNo,
                                                 CardNumber = a.CardNumber,
                                                 TinNumber = a.TinNumber,
                                                 TaxYesNo = a.TaxYesNo,

                                                 MobileNo = a.MobileNo,
                                                 EmergencyMobileNo = a.EmergencyMobileNo,
                                                 FamilyMobileNo = a.FamilyMobileNo,
                                                 PhoneNo = a.PhoneNo,
                                                 EmailID = a.EmailID,

                                                 DesignationId = a.DesignationId,
                                                 CategoryId = a.CategoryId,
                                                 GradeId = a.GradeId,

                                                 CompanyId = a.CompanyId,
                                                 UnitId = a.UnitId,
                                                 DepartmentId = a.DepartmentId,

                                                 SectionId = a.SectionId,
                                                 SubSectionId = a.SubSectionId,
                                                 FloorId = a.FloorId,
                                                 LineId = a.LineId,
                                                 Amount = a.Amount,

                                                 PayrollId = a.Id,
                                                 PayrollConnectId = _dataVm.value,
                                                 //   SalaryYesNo = a.SalaryYesNo,
                                                 Active = 1,
                                                 CreatedBy = _dataVm.id,
                                                 CreatedOn = DateTime.Now,
                                                 SsOgNo = 1,
                                                 InTime = a.InTime.TimeOfDay,
                                                 LunchInTime = a.LunchInTime.TimeOfDay,
                                                 LunchOutTime = a.LunchOutTime.TimeOfDay,
                                                 OutTime = a.OutTime.TimeOfDay
                                             }).ToList();

            string json = JsonConvert.SerializeObject(new { Table = dtList });
            DataSet set = JsonConvert.DeserializeObject<DataSet>(json);

            using (SqlBulkCopy sqlBulkCopy = new SqlBulkCopy(con))
            {
                //Set the database table name
                sqlBulkCopy.DestinationTableName = "dbo.EMP_EmployeeDatas";
                // write mapping , the left is your AbstractTcItem's property , the right is the column name of your sql table
                sqlBulkCopy.ColumnMappings.Add("EmployeeID", "EmployeeID");
                sqlBulkCopy.ColumnMappings.Add("PunchCardNo", "PunchCardNo");
                sqlBulkCopy.ColumnMappings.Add("EmployeeName", "EmployeeName");
                sqlBulkCopy.ColumnMappings.Add("EmployeeBnName", "EmployeeBnName");
                sqlBulkCopy.ColumnMappings.Add("NationalID", "NationalID");
                sqlBulkCopy.ColumnMappings.Add("BioRegistrationNo", "BioRegistrationNo");
                sqlBulkCopy.ColumnMappings.Add("Doj", "Doj");
                sqlBulkCopy.ColumnMappings.Add("Dob", "Dob");
                sqlBulkCopy.ColumnMappings.Add("Dos", "Dos");
                sqlBulkCopy.ColumnMappings.Add("BloodGroup", "BloodGroup");
                sqlBulkCopy.ColumnMappings.Add("Gender", "Gender");
                sqlBulkCopy.ColumnMappings.Add("Weekend", "Weekend");
                sqlBulkCopy.ColumnMappings.Add("Photo", "Photo");
                sqlBulkCopy.ColumnMappings.Add("ManualID", "ManualID");

                sqlBulkCopy.ColumnMappings.Add("BankId", "BankId");
                sqlBulkCopy.ColumnMappings.Add("AccountNo", "AccountNo");
                sqlBulkCopy.ColumnMappings.Add("CardNumber", "CardNumber");
                sqlBulkCopy.ColumnMappings.Add("TinNumber", "TinNumber");
                sqlBulkCopy.ColumnMappings.Add("TaxYesNo", "TaxYesNo");

                sqlBulkCopy.ColumnMappings.Add("MobileNo", "MobileNo");
                sqlBulkCopy.ColumnMappings.Add("EmergencyMobileNo", "EmergencyMobileNo");
                sqlBulkCopy.ColumnMappings.Add("FamilyMobileNo", "FamilyMobileNo");
                sqlBulkCopy.ColumnMappings.Add("PhoneNo", "PhoneNo");
                sqlBulkCopy.ColumnMappings.Add("EmailID", "EmailID");

                sqlBulkCopy.ColumnMappings.Add("DesignationId", "DesignationId");
                sqlBulkCopy.ColumnMappings.Add("CategoryId", "CategoryId");
                sqlBulkCopy.ColumnMappings.Add("GradeId", "GradeId");

                sqlBulkCopy.ColumnMappings.Add("CompanyId", "CompanyId");
                sqlBulkCopy.ColumnMappings.Add("UnitId", "UnitId");
                sqlBulkCopy.ColumnMappings.Add("DepartmentId", "DepartmentId");

                sqlBulkCopy.ColumnMappings.Add("SectionId", "SectionId");
                sqlBulkCopy.ColumnMappings.Add("SubSectionId", "SubSectionId");
                sqlBulkCopy.ColumnMappings.Add("FloorId", "FloorId");
                sqlBulkCopy.ColumnMappings.Add("LineId", "LineId");
                sqlBulkCopy.ColumnMappings.Add("Amount", "Amount");

                sqlBulkCopy.ColumnMappings.Add("PayrollId", "PayrollId");
                sqlBulkCopy.ColumnMappings.Add("PayrollConnectId", "PayrollConnectId");
                //sqlBulkCopy.ColumnMappings.Add("SalaryYesNo", "SalaryYesNo");
                sqlBulkCopy.ColumnMappings.Add("Active", "Active");
                sqlBulkCopy.ColumnMappings.Add("CreatedBy", "CreatedBy");
                sqlBulkCopy.ColumnMappings.Add("CreatedOn", "CreatedOn");
                sqlBulkCopy.ColumnMappings.Add("SsOgNo", "SsOgNo");

                sqlBulkCopy.ColumnMappings.Add("InTime", "InTime");
                sqlBulkCopy.ColumnMappings.Add("LunchInTime", "LunchInTime");
                sqlBulkCopy.ColumnMappings.Add("LunchOutTime", "LunchOutTime");
                sqlBulkCopy.ColumnMappings.Add("OutTime", "OutTime");
                con.Open();

                sqlBulkCopy.WriteToServerAsync(set.Tables[0]);
                con.Close();
            }
            return "Success";
        }
        private async Task<string> InsertMemberShipIDFunction(int userId)
        {
            using var con = new SqlConnection(Connection.fair_con);
            DynamicParameters param = new DynamicParameters();
            param.Add("@UserId", userId);
            string mgs = await con.QuerySingleOrDefaultAsync<string>("_BulkMember_Created_SP", param, commandType: CommandType.StoredProcedure);
            await Payroll_To_Payroll_Transfer(userId);
            return mgs;

        }
        private async Task<string> InsertUserFunction(int userId)
        {
            using var con = new SqlConnection(Connection.con);
            DynamicParameters param = new DynamicParameters();
            param.Add("@UserId", userId);
            param.Add("@Password", "1234");
            return await con.QuerySingleOrDefaultAsync<string>("_FSM_SEC_Admin_User_Insert", param, commandType: CommandType.StoredProcedure);

        }
        #endregion
        #endregion
        public async Task<Input_Output_Vm> SingleTransactionForwadKafa(long id, long payrollId, int transactionType, DateTime transactionDate, decimal amount, int payrollConnectId, int userid)
        {
            Input_Output_Vm returnSms = new Input_Output_Vm() { id = 10 };
            try
            {
                fsm_item_select_vm _payApi = GetList<fsm_item_select_vm>(Connection.master_con,
                                       "SEC_DropDown_Select_Common",
                                       "get_payroll",
                                       payrollConnectId.ToString()).FirstOrDefault();
                if (_payApi.value > 0)
                {
                    APIResponseModel response = await KafkaManagerService
                                                .SendDataToKafka(JsonConvert
                                                .SerializeObject(new List<FSM_GroceryDeductionVm>()
                                                                 {
                                                                       new FSM_GroceryDeductionVm()
                                                                       {
                                                                           Id= id,
                                                                           ReferType=0,
                                                                           PayrollId= payrollId,
                                                                           Balance=transactionType==2?amount:-amount,
                                                                           Doj=transactionDate
                                                                       }
                                                                 }),
                                                                _payApi.routingname,
                                                                "FPC");
                    response = response ?? new APIResponseModel();
                    returnSms.id = response.IsSuccess;

                    returnSms.result = returnSms.id == 1 ? "Payment process done, waiting for the deduction of payroll !!"
                                                           : response.IsSuccess == 8 ? "Already Existed"
                                                           : response.ErrorMessage;
                }

            }
            catch (Exception ex)
            {
                returnSms.id = 10;
                returnSms.result = ex.Message;
                //throw;
            }
            return returnSms;
        }
        private async Task<FSM_TypeComVm> BulkTransactionForwadKafa(List<FSM_GroceryDeductionVm> _goApiDataList, fsm_item_select_vm _payApi, int userId)
        {
            //var kjfdakdj= _goApiDataList.Where(s => s.Id == 182985).ToList();
            FSM_TypeComVm returnSms = new FSM_TypeComVm() { Id = 10 };
            try
            {
                int index = 0;
                var groupQuery = _goApiDataList.GroupBy(f => index++ / 20).ToList();
                foreach (var f in groupQuery)
                {

                    APIResponseModel response = await KafkaManagerService.SendDataToKafka(JsonConvert.SerializeObject(f.ToList()),
                                                                _payApi.routingname,
                                                                "FPC");
                    response = response ?? new APIResponseModel();
                    returnSms.Id = response.IsSuccess;

                    returnSms.Name = response.IsSuccess == 1 ? "Success" : response.IsSuccess == 8 ? "Already Existed" : response.ErrorMessage;
                    returnSms.Name = _payApi.mainurl + " (" + _payApi.label + ") : " + returnSms.Name;
                }

            }
            catch (Exception ex)
            {
                returnSms.Id = 10;
                returnSms.Name = ex.Message;
                //throw;
            }
            return returnSms;
        }
        #endregion
        #region FPC To Payroll AND Payroll To FPC
        public async Task<string> From_FPC_To_Payroll(int payrollId, int userId)
        {
            string returnSms = "Already Existed !!";
            try
            {
                using var con = new SqlConnection(Connection.fair_con);
                List<fsm_item_select_vm> payrollList = GetDropDownPayroll(payrollId);
                payrollList ??= new List<fsm_item_select_vm>();
                if (payrollList.Count() > 0)
                {
                    string queryTxt = @"select a.Id,c.PayrollId,c.PayrollConnectId Year,a.TransactionDate Doj,
                                               (case when a.TransactionType=2 then TotalAmount+ProcessingCost else -(TotalAmount+ProcessingCost) end) Balance
                                        from FSM_TRN_RequisitionOrTransactionDatas a,
                                        FSM_ACC_MemberShipDatas b,
                                        Snowtex_Master_DB.dbo.EMP_EmployeeDatas c 
                                        Where a.Completed=1 and a.Approval=1 and a.TotalAmount!=0
                                                   and a.PaymentMode=0 and a.MemberShipId=b.Id
                                                   and b.EmployeeId =c.Id";

                    List<FSM_GroceryDeductionVm> invoiceList = con.QueryAsync<FSM_GroceryDeductionVm>(queryTxt).Result.ToList();
                    invoiceList ??= new List<FSM_GroceryDeductionVm>();
                    if (invoiceList.Count() > 0)
                    {
                        payrollList = payrollList.Count() > 1 ? (from a in payrollList
                                                                 join b in invoiceList.Select(s => s.Year).Distinct().ToList() on a.value equals b
                                                                 select a).ToList() : payrollList;

                        returnSms = "";
                        foreach (var x in payrollList)
                        {
                            List<FSM_GroceryDeductionVm> tempInvoiceList = invoiceList.Where(s => s.Year == x.value).ToList();
                            if (tempInvoiceList.Any())
                            {
                                FSM_TypeComVm mgs = await BulkTransactionForwadKafa(tempInvoiceList, x, userId);

                                returnSms += (mgs.Name + Environment.NewLine + Environment.NewLine);
                            }
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                returnSms = ex.Message;
                //throw;
            }
            //    returnSms +=Environment.NewLine + Environment.NewLine + Environment.NewLine + error;

            return returnSms;
        }
        public async Task<string> From_Payroll_To_FPC(int payrollId)
        {
            string returnSms = "";
            try
            {
                using var con = new SqlConnection(Connection.fair_con);
                List<fsm_item_select_vm> payrollList = payrollId == 0 ? new List<fsm_item_select_vm>()
                                                                    : GetDropDownPayroll(payrollId);
                payrollList ??= new List<fsm_item_select_vm>();
                if (payrollList.Count() > 0)
                {
                    foreach (var x in payrollList)
                    {
                        await new ApiConnection().GetFPCPaidInformation(x.mainurl + x.barcode + "GetFPCPaidInformation");
                        returnSms += Environment.NewLine + x.mainurl + "FPCPaidInformation has been called !!";
                    }
                }
            }
            catch (Exception ex)
            {
                returnSms = ex.Message;
                //throw;
            }
            return returnSms;
        }
        private async Task<int> Payroll_To_Payroll_Transfer(int userId)
        {
            int returnSms = 8;
            try
            {
                using var con = new SqlConnection(Connection.fair_con);
                List<fsm_item_select_vm> payrollList = GetDropDownPayroll(-1);
                payrollList ??= new List<fsm_item_select_vm>();
                if (payrollList.Count() > 0)
                {
                    string queryTxt = @"select m.Id,emp.PayrollConnectId Year
                                        from(select t2.*
	                                            from (select b.Id,b.EmpCode,a.ManualID,b.EmployeeId 
	                                            from Snowtex_Master_DB.dbo.EMP_EmployeeDatas a,
	                                            FSM_ACC_MemberShipDatas b
	                                            where a.Active=1 and ISNULL(ManualID,'')!='' and a.Id=b.EmployeeId)t1

	                                            join FSM_ACC_MemberShipDatas t2 on t1.ManualID collate SQL_Latin1_General_CP1_CI_AS =t2.EmpCode
	                                            where t1.Id!=t2.Id)v
	                                            join FSM_TRN_RequisitionOrTransactionDatas m on v.Id=m.MemberShipId and m.PaidMonth=0 and m.Completed=1 
                                                                                                and m.TotalAmount!=0
	                                            join Snowtex_Master_DB.dbo.EMP_EmployeeDatas emp on v.EmployeeId=emp.Id";

                    List<FSM_GroceryDeductionVm> invoiceList = con.QueryAsync<FSM_GroceryDeductionVm>(queryTxt).Result.ToList();
                    invoiceList ??= new List<FSM_GroceryDeductionVm>();
                    if (invoiceList.Count() > 0)
                    {
                        foreach (var x in payrollList)
                        {
                            List<FSM_GroceryDeductionVm> tempInvoiceList = invoiceList.Where(s => s.Year == x.value).ToList();
                            if (tempInvoiceList.Any())
                            {
                                int index = 0;
                                var groupQuery = tempInvoiceList.GroupBy(f => index++ / 20).ToList();
                                int payrollWisteTemp = 0;
                                foreach (var f in groupQuery)
                                {
                                    APIResponseModel response = await KafkaManagerService.SendDataToKafka(JsonConvert.SerializeObject(f.Select(s=>s.Id).ToList()),
                                                                                    x.routingname,
                                                                                    "FPC-TRANSFER");
                                    returnSms = response.IsSuccess;
                                    payrollWisteTemp = response.IsSuccess == 1 ? 1 : payrollWisteTemp;
                                }
                                if (payrollWisteTemp == 1)
                                {
                                    var param = new DynamicParameters();

                                    param.Add("@UserId", userId);
                                    param.Add("@PayrollId", x.value);

                                    await con.QuerySingleOrDefaultAsync<int>("_BulkMember_Transafer_SP",
                                        param, commandType: CommandType.StoredProcedure);

                                }
                            }
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                // returnSms = ex.Message;
                returnSms = 500;
                //throw;
            }

            return returnSms;
        }
        #endregion
        #region Kafka Send Sms
        public async Task<APIResponseModel> SendGlobalMessageAsync(string mobilenumber, string mgsTxt)
        {
            APIResponseModel res = new APIResponseModel()
            {
                IsSuccess = 0
            };
            try
            {

                res = await KafkaManagerService.SendDataToKafka(JsonConvert.SerializeObject(new { mobilenumber, mgstxt = mgsTxt }),
                                                                "SMS-DATA",
                                                                "FPC");
            }
            catch (Exception ex)
            {
                res.IsSuccess = 10;
                res.ErrorMessage = ex.Message;
                //throw;
            }
            return res;
        }

        #endregion
    }
}
