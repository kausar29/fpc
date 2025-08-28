using Microsoft.Reporting.WebForms;
using ReportProject.GlobalModel;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

namespace ReportProject.FairShopManagement.VoucherReport.TrailBalance 
{
    public partial class TrailBalanceRpt : System.Web.UI.Page   
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            if (!Page.IsPostBack)
            {
                string token = string.Empty;
                string fromDate = string.Empty;
                string toDate = string.Empty;
                string voucherTypeId = string.Empty;
                string CompanyId = string.Empty;
                string storeId = string.Empty;
                string voucherNo = string.Empty;


                if (Request.QueryString["tkcnfrce"] != null)
                {
                    token = Request.QueryString["tkcnfrce"].ToString();
                    fromDate = Request.QueryString["fromdate"] == null ? "" : Request.QueryString["fromdate"].ToString();
                    toDate = Request.QueryString["todate"] == null ? "" :Request.QueryString["todate"].ToString();
                    voucherTypeId = Request.QueryString["vouchertypeid"] == null ? "" : Request.QueryString["vouchertypeid"];
                    storeId = Request.QueryString["storeid"] == null ? "" : Request.QueryString["storeid"].ToString();
                    voucherNo = Request.QueryString["voucherno"] == null ? "" : Request.QueryString["voucherno"].ToString();
                    CompanyId = Request.QueryString["companyid"] == null ?"" : Request.QueryString["companyid"].ToString();

                    generateReport(fromDate, toDate, voucherTypeId, storeId, voucherNo, CompanyId);
                }
            }
        }
        protected void generateReport(string fromDate, string toDate, string voucherTypeId, string storeId, string voucherNo, string CompanyId)
        {
            DataTable dt = GetSPResult( fromDate,  toDate,  voucherTypeId,  storeId,  voucherNo,  CompanyId);
           
            ReportDataSource rd = new ReportDataSource("TrailBalanceDataSet", dt);
            ReportViewer1.LocalReport.DataSources.Add(rd);
            ReportViewer1.LocalReport.DisplayName = "Voucher_List_" + DateTime.Now.ToString("yyyyMMMddhhmmsstt");
            ReportViewer1.LocalReport.Refresh();
        }

        private DataTable GetSPResult(string fromDate, string toDate, string voucherTypeId, string storeId, string voucherNo, string CompanyId)
        {
            DataTable ResultsTable = new DataTable();
            SqlConnection conn = new SqlConnection(ConfigurationManager.ConnectionStrings["SqlFairShop"].ConnectionString);

            try
            {
                SqlCommand cmd = new SqlCommand("RPT_FSM_ACC_LedgerDatas_TrailBalance", conn);
                cmd.Parameters.AddWithValue("@FromDate", fromDate);
                cmd.Parameters.AddWithValue("@ToDate", toDate);
                cmd.Parameters.AddWithValue("@voucherTypeId", voucherTypeId);
                cmd.Parameters.AddWithValue("@StoreId", storeId);
                cmd.Parameters.AddWithValue("@voucherNo", voucherNo);
                cmd.Parameters.AddWithValue("@CompanyId", CompanyId);
                cmd.CommandType = CommandType.StoredProcedure;
                SqlDataAdapter adapter = new SqlDataAdapter(cmd);
                adapter.Fill(ResultsTable);
            }
            catch (Exception ex)
            {
                throw ex;
                //Response.Write(ex.ToString());
            }
            finally
            {
                if (conn != null)
                {
                    conn.Close();
                }
            }

            return ResultsTable;
        }
       
    }
}