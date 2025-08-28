using ClosedXML.Excel;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.DBConnection
{
    public class DataManager: IDataManager 
    {
        private readonly IConfiguration _configuration;

        public DataManager(IConfiguration configuration)
        {
            _configuration = configuration;
        }
        public string GetFairCon()
        {
            return _configuration.GetConnectionString("fair_shop_con");
        }
        public string Getmaster_con()
        {
            return _configuration.GetConnectionString("master_con");
        }
        public string Getdatabaseconnection()
        {
            return _configuration.GetConnectionString("databaseconnection");
        }

        public async Task<List<T>> ReturnListBySPAllString<T>(string conString,string SpName, params object[] parameters) where T : class, new() 
        {
            var Conn = new SqlConnection(conString);
            var lst = new List<T>();
            try
            {
                using (var command = Conn.CreateCommand())
                {
                    command.CommandText = SpName;
                    command.CommandType = CommandType.StoredProcedure;
                    Conn.Open();
                    if (parameters != null)
                        foreach (var p in parameters)
                            command.Parameters.Add(p);

                    using (var reader = command.ExecuteReader())
                    {
                        var lstColumns = new T().GetType().GetProperties(BindingFlags.DeclaredOnly | BindingFlags.Instance | BindingFlags.Public | BindingFlags.NonPublic).ToList();
                        while (reader.Read())
                        {
                            var newObject = new T();
                            for (var i = 0; i < reader.FieldCount; i++)
                            {
                                var name = reader.GetName(i);
                                PropertyInfo? prop = lstColumns.Find(a => a.Name.ToLower().Equals(name.ToLower()));
                                if (prop == null)
                                {
                                    continue;
                                }
                                var val = reader.IsDBNull(i) ? null : reader[i];
                                prop.SetValue(newObject, val?.ToString(), null);
                            }
                            lst.Add(newObject);
                        }

                    }
                }
            }
            catch (Exception ex)
            {
                ex.Message?.ToString();
            }
            finally
            {
                Conn.Close();
            }
            return await Task.Run(() => lst);
        }
        public async Task<List<T>> ReturnListBySP<T>(string conString,  string SpName, params object[] parameters) where T : class, new()
        {
            var Conn = new SqlConnection(conString);
            var lst = new List<T>();
            try
            {
                using (var command = Conn.CreateCommand())
                {
                    command.CommandText = SpName;
                    command.CommandType = CommandType.StoredProcedure;
                    Conn.Open();
                    if (parameters != null)
                        foreach (var p in parameters)
                            command.Parameters.Add(p);

                    using (var reader = command.ExecuteReader())
                    {

                        var lstColumns = new T().GetType().GetProperties(BindingFlags.DeclaredOnly | BindingFlags.Instance | BindingFlags.Public | BindingFlags.NonPublic).ToList();
                        while (reader.Read())
                        {
                            var newObject = new T();
                            for (var i = 0; i < reader.FieldCount; i++)
                            {
                                var name = reader.GetName(i);
                                PropertyInfo? prop = lstColumns.Find(a => a.Name.ToLower().Equals(name.ToLower()));
                                if (prop == null)
                                {
                                    continue;
                                }
                                var val = reader.IsDBNull(i) ? null : reader[i];
                                prop.SetValue(newObject, val, null);
                            }
                            lst.Add(newObject);
                        }

                    }
                }
            }
            catch (Exception ex)
            {
                ex.Message?.ToString();
            }
            finally
            {
                Conn.Close();
            }
            return await Task.Run(() => lst);
        }
        /*
       private async Task<List<MessageVm>> GetData(int? LoadOption, int UserId = 0,long Id = 0) 
        {
            List<SqlParameter> parameterList = new List<SqlParameter>();
            parameterList.Add(new SqlParameter("@LoadOption", LoadOption));
            parameterList.Add(new SqlParameter("@Id", Id));
            parameterList.Add(new SqlParameter("@UserId", UserId)); 

            SqlParameter[] parameters = parameterList.ToArray();
            var list = await _dataManager.ReturnListBySP<MessageVm>(_dataManager.GetFairCon(), GetSp, parameters); 
            return new(list);
        } 
         */
        public async Task<DataSet> ReturnDataSet(string conString, string SpName, params object[] parameters)
        {
            var Conn = new SqlConnection(conString);
            DataSet ds = new DataSet();

            try
            {
                using (var command = Conn.CreateCommand())
                {
                    command.CommandText = SpName;
                    command.CommandType = CommandType.StoredProcedure;
                    Conn.Open();
                    if (parameters != null)
                        foreach (var p in parameters)
                            command.Parameters.Add(p);
                    SqlDataAdapter adapt = new SqlDataAdapter(command);
                    adapt.Fill(ds);
                }
            }
            catch (Exception ex)
            {
                ex.Message?.ToString();
            }
            finally
            {
                Conn.Close();
            }
            return await Task.Run(() => ds);
        }

        public async Task<List<Dictionary<string, string>>> ReturnDictionaryListBySP(string conString, string SpName, params object[] parameters)
        {
            var Conn = new SqlConnection(conString);
            var dt = new DataTable();
            List<Dictionary<string, string>> _objList = new List<Dictionary<string, string>>();
            try
            {
                using (var command = Conn.CreateCommand())
                {
                    command.CommandText = SpName;
                    command.CommandType = CommandType.StoredProcedure;
                    command.CommandTimeout = 600000;
                    Conn.Open();
                    if (parameters != null)
                        foreach (var p in parameters)
                            command.Parameters.Add(p);
                    using (var reader = command.ExecuteReader())
                    {
                        dt.Load(reader);
                        foreach (DataRow d in dt.Rows)
                        {
                            Dictionary<string, string> list = new Dictionary<string, string>();
                            foreach (DataColumn dc in dt.Columns)
                            {
                                list[dc.ToString()] = d[dc].ToString();
                            }
                            _objList.Add(list);
                        }
                    }
                }
            }
            catch (SqlException ex)
            {
                ex.ToString();
            }
            finally
            {
                Conn.Close();
            }
            return await Task.Run(() => _objList);
        }

        public async Task<DataTable> ReturnDataTableBySP(string conString, string SpName, params object[] parameters)
        {
            var Conn = new SqlConnection(conString);
            var dt = new DataTable();
            try
            {
                using (var command = Conn.CreateCommand())
                {
                    command.CommandText = SpName;
                    command.CommandType = CommandType.StoredProcedure;
                    command.CommandTimeout = 1200; 
                    Conn.Open();
                    if (parameters != null)
                        foreach (var p in parameters)
                            command.Parameters.Add(p);
                    SqlDataReader dr = command.ExecuteReader();
                    dt.Load(dr);
                }
            }
            catch (SqlException ex)
            {
                ex.ToString();
            }
            finally
            {
                Conn.Close();
            }
            return await Task.Run(() => dt);
        }

        public async Task<DataTable> ReturnDataTableByQuery(string conString, string query)
        {
            var Conn = new SqlConnection(conString);
            var dt = new DataTable();
            try
            {
                using (var command = Conn.CreateCommand())
                {
                    command.CommandText = query;
                    command.CommandType = CommandType.Text;
                    command.CommandTimeout = 1200; 
                    Conn.Open();
                    SqlDataReader dr = command.ExecuteReader();
                    dt.Load(dr);
                }
            }
            catch (SqlException ex)
            {
                ex.ToString();
            }
            finally
            {
                Conn.Close();
            }
            return await Task.Run(() => dt);
        }
        public async Task<DataTable> ListToDataTable<T>(List<T> items)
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
            return await Task.Run(() => dataTable);
        }

        public async Task<DataTable> DictionaryToDataTable(List<Dictionary<string, string>> list) 
        {
            DataTable dataTable = new DataTable("DashboardData");

            try
            {
                if (list == null || list.Count == 0)
                    return dataTable;
                foreach (var column in list.First().Keys)
                {
                    dataTable.Columns.Add(column, typeof(string));
                }
                foreach (var dict in list)
                {
                    var row = dataTable.NewRow();
                    foreach (var kvp in dict)
                    {
                        row[kvp.Key] = kvp.Value;
                    }
                    dataTable.Rows.Add(row);
                }
                return await Task.FromResult(dataTable);
            }
            catch (Exception ex)
            {
                throw;
            }
        }



        public async Task<ResultObject> SaveDataBySP( string conString, string SpName, params object[] parameters)  
        {
            var Conn = new SqlConnection(conString);
            ResultObject objResult = new ResultObject() { ResultID = "", Error = "", Message = "0", NoOfRows = "", ExMessage = "" };
            try
            {
                using (var cmd = Conn.CreateCommand())
                {
                    cmd.CommandText = SpName;
                    cmd.CommandType = CommandType.StoredProcedure;

                    if (parameters != null)
                        foreach (var p in parameters)
                            cmd.Parameters.Add(p);
                    Conn.Open();
                    objResult.NoOfRows = cmd.ExecuteNonQuery().ToString();
                    objResult.Error = cmd.Parameters["@ErrNo"].Value.ToString();
                    objResult.ResultID = cmd.Parameters["@IdentityValue"].Value.ToString();

                    if (int.Parse(objResult.NoOfRows) > 0 && Int64.Parse(objResult.ResultID ?? "0") > 0)
                    {
                        objResult.Message = "Operation successful.";
                    }
                    else
                    {
                        if (objResult.Error != "0")
                        {
                            objResult.Message = "Operation failed.";
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                objResult.ExMessage = ex.ToString();
                objResult.ResultID = "0";
                objResult.Error = "-1";
                objResult.Message = "Exception: Operation failed.";
            }
            finally
            {
                Conn.Close();
            }
            return await Task.Run(() => objResult);
        }
        /*
          private async Task<ResultObject> SetData(int? SaveOption, NotificationMessage obj)
        {
            ResultObject objResult = new ResultObject();
            List<SqlParameter> parameterList = new List<SqlParameter>();
            parameterList.Add(new SqlParameter("@SaveOption", SaveOption));
            parameterList.Add(new SqlParameter("@Id", obj.Id)); 
            parameterList.Add(new SqlParameter("@UserId", obj.UserId));
            parameterList.Add(new SqlParameter("@ReceiverUserId", obj.ReceiverUserId));
            parameterList.Add(new SqlParameter("@MessageText", obj.MessageText));
            parameterList.Add(new SqlParameter("@Icon", obj.Icon));
            parameterList.Add(new SqlParameter("@Url", obj.Url)); 
            parameterList.Add(new SqlParameter("@MessageIds", obj.@MessageIds)); 

            parameterList.Add(new SqlParameter("@IdentityValue", SqlDbType.BigInt, 20, ParameterDirection.Output, false, 0, 0, "", DataRowVersion.Default, null));
            parameterList.Add(new SqlParameter("@ErrNo", SqlDbType.Int, 20, ParameterDirection.Output, false, 0, 0, "", DataRowVersion.Default, null));
            SqlParameter[] parameters = parameterList.ToArray();
            objResult = await _dataManager.SaveDataBySP(_dataManager.GetFairCon(), SetSp, parameters);
            return (objResult);
        }
         
         */
        public async Task<ResultObject> SaveDataBySPWithMessage(string conString, string SpName, params object[] parameters) 
        {
            var Conn = new SqlConnection(conString);
            ResultObject objResult = new ResultObject() { ResultID = "", Error = "", Message = "0", NoOfRows = "", ExMessage = "" };
            try
            {
                using (var cmd = Conn.CreateCommand())
                {
                    cmd.CommandText = SpName;
                    cmd.CommandType = CommandType.StoredProcedure;

                    if (parameters != null)
                        foreach (var p in parameters)
                            cmd.Parameters.Add(p);
                    Conn.Open();
                    objResult.NoOfRows = cmd.ExecuteNonQuery().ToString();
                    objResult.Error = cmd.Parameters["@ErrNo"].Value.ToString();
                    objResult.ResultID = cmd.Parameters["@IdentityValue"].Value.ToString();
                    objResult.MessageList = cmd.Parameters["@Messageresult"].Value.ToString();

                    if (int.Parse(objResult.NoOfRows) > 0 && Int64.Parse(objResult.ResultID ?? "0") > 0)
                    {
                        objResult.Message = "Operation successful.";
                    }
                    else if ( Int64.Parse(objResult.ResultID ?? "0") == 0)
                    {
                        objResult.Message = "Operation failed.";
                    }
                    else
                    {
                        if (objResult.Error != "0")
                        {
                            objResult.Message = "Operation failed.";
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                objResult.ExMessage = ex.ToString();
                objResult.ResultID = "0";
                objResult.Error = "-1";
                objResult.Message = "Exception: Operation failed.";
            }
            finally
            {
                Conn.Close();
            }
            return await Task.Run(() => objResult);
        }


    }
    public class ResultObject
    {
        public string? ResultID { get; set; }
        public string? Message { get; set; }
        public string? NoOfRows { get; set; }
        public string? Error { get; set; }
        public string? ExMessage { get; set; }
        public string? MessageList { get; set; } 
    }
    public interface IDataManager
    {
        Task<DataTable> DictionaryToDataTable(List<Dictionary<string, string>> list);
        string Getdatabaseconnection();
        string GetFairCon();
        string Getmaster_con();
        Task<DataTable> ListToDataTable<T>(List<T> items);
        Task<DataSet> ReturnDataSet(string conString, string SpName, params object[] parameters);
        Task<DataTable> ReturnDataTableByQuery(string conString, string query);
        Task<DataTable> ReturnDataTableBySP(string conString, string SpName, params object[] parameters);
        Task<List<Dictionary<string, string>>> ReturnDictionaryListBySP(string conString, string SpName, params object[] parameters);
        Task<List<T>> ReturnListBySP<T>(string conString, string SpName, params object[] parameters) where T : class, new();
        Task<List<T>> ReturnListBySPAllString<T>(string conString, string SpName, params object[] parameters) where T : class, new();
        Task<ResultObject> SaveDataBySP(string conString, string SpName, params object[] parameters);
        Task<ResultObject> SaveDataBySPWithMessage(string conString, string SpName, params object[] parameters);
    }
    public static class ExcelGenerator
    {
        public static IActionResult GenerateExcel01(DataTable dt, string title, string secondTitle)
        {
            if (dt.Rows.Count > 0)
            {
                using (var wb = new XLWorkbook())
                {
                    var ws = wb.Worksheets.Add(dt, "Worksheet Report");
                    ws.PageSetup.FitToPages(1, 1);
                    ws.PageSetup.PageOrientation = XLPageOrientation.Landscape;
                    ws.PageSetup.PaperSize = XLPaperSize.A4Paper;

                    ws.Tables.FirstOrDefault().ShowAutoFilter = false;
                    ws.Tables.FirstOrDefault().Theme = XLTableTheme.None; 

                    ws.Row(1).InsertRowsAbove(1);
                    ws.Row(1).InsertRowsBelow(1);

                    var lastColumnIndex = dt.Columns.Count - 1;
                    var lastColumnName = GetExcelColumnName(lastColumnIndex);

                    var tileMargeRange = $"A1:{lastColumnName}1";
                    var SecondtileMargeRange = $"A2:{lastColumnName}2";

                    ws.Range(tileMargeRange).Row(1).Merge();
                    ws.Range(SecondtileMargeRange).Row(1).Merge();

                    ws.Cell(1, 1).Style.Font.FontSize = 16;
                    ws.Cell(1, 1).Style.Font.FontColor = XLColor.Black;
                    ws.Cell(1, 1).Style.Alignment.Horizontal = XLAlignmentHorizontalValues.Center;
                    ws.Cell(1, 1).Style.Font.SetBold();
                    ws.Cell(1, 1).Value = title;
                    ws.Cell(2, 1).Style.Font.FontSize = 14;
                    ws.Cell(2, 1).Style.Font.FontColor = XLColor.Black;
                    ws.Cell(2, 1).Style.Alignment.Horizontal = XLAlignmentHorizontalValues.Center;
                    ws.Cell(2, 1).Style.Font.SetBold();
                    ws.Cell(2, 1).Value = secondTitle;

                    using (MemoryStream ms = new MemoryStream())
                    {
                        wb.SaveAs(ms);
                        ms.Seek(0, SeekOrigin.Begin);
                        var fileBytes = ms.ToArray();
                        var fileName = $"Worksheet-{DateTime.Now.ToString("dd-MM-yyyy-HHmmss")}.xlsx";

                        // Return the Excel file as a downloadable attachment
                        return new FileContentResult(fileBytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
                        {
                            FileDownloadName = fileName
                        };
                    }
                }
            }
            else
            {
                return new ContentResult
                {
                    StatusCode = StatusCodes.Status204NoContent, // Use an appropriate status code
                    Content = "No data to export."
                };
            }
        }
        /*
        [HttpGet("ExportDailyProductOrder")]
        public async Task<IActionResult> GetDailyProductOrder(string? FromDate, string? ToDate, int? StoreId)  
        {
            var UserName = User?.Identity?.Name;
            var dt = await  _IStoreReportDAL.GetOrderQtyDataTable(UserName, FromDate, ToDate, StoreId);
            dt.Columns.Remove("Image");
            dt.Columns.Remove("RetailPrice");
            var title = "Daily Product Order";
            var secondTitle = "" + FromDate + " - " + ToDate + "";
            //return GenerateExcel(dt, title, secondTitle);  
            return ExcelGenerator.GenerateExcel01(dt, title, secondTitle);
        }

         */

        private static string GetExcelColumnName(int columnIndex)
        {
            int dividend = columnIndex + 1;
            string columnName = string.Empty;

            while (dividend > 0)
            {
                int remainder = (dividend - 1) % 26;
                columnName = (char)(65 + remainder) + columnName;
                dividend = (dividend - remainder) / 26;
            }

            return columnName;
        }
    }
}
