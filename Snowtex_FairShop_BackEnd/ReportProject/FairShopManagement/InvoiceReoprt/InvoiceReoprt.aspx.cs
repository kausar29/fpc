using Microsoft.Reporting.WebForms;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

namespace ReportProject.FairShopManagement.InvoiceReoprt
{
    public partial class InvoiceReoprt : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            if (!Page.IsPostBack)
            {
                string token = string.Empty;
                string id = string.Empty;
                string transactionDate = string.Empty;
                string deliverySlipNo = string.Empty;

                if (Request.QueryString["tkcnfrce"] != null)
                {
                    token = Request.QueryString["tkcnfrce"].ToString();
                    id = Request.QueryString["Id"].ToString();
                    transactionDate = Request.QueryString["TransactionDate"]==null?"": Request.QueryString["TransactionDate"].ToString();
                    deliverySlipNo = Request.QueryString["DeliverySlipNo"] == null ? "" : Request.QueryString["DeliverySlipNo"].ToString();

                    generateReport(id, transactionDate, deliverySlipNo);

                }


            }

        }
        protected void generateReport(string id, string transactionDate, string deliverySlipNo)
        {
            DataTable dt = GetSPResult(id, transactionDate, deliverySlipNo);
            ReportDataSource rd = new ReportDataSource("InvoiceDataSet", dt);
            ReportViewer1.LocalReport.DataSources.Add(rd);
            ReportViewer1.LocalReport.Refresh();
        }

        private DataTable GetSPResult(string id, string transactionDate, string deliverySlipNo)
        {
            DataTable ResultsTable = new DataTable();
            SqlConnection conn = new SqlConnection(ConfigurationManager
              .ConnectionStrings["SqlFairShop"].ConnectionString);

            try
            {
                SqlCommand cmd = new SqlCommand("RPT_FSM_Invoice_Select", conn);
                cmd.Parameters.AddWithValue("@Id", id);
                cmd.Parameters.AddWithValue("@TransactionDate", transactionDate);
                cmd.Parameters.AddWithValue("@DeliverySlipNo", deliverySlipNo);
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