using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.DBConnection
{
    public class CommonGet<T>
    {
        //private static SqlDataAdapter da;
        //private static SqlConnection dbConn;
        //private static SqlCommand cmd;
        //private static DataSet ds;
        //private static DataTable dt;
        //private static int totalCount = 0;
       // private static int totalData = 0;

        private static string ConnectionString = Connection.con;
        public static GridEntity<T> GetGridData(GridOptions gridOption, string ProcName, string CallType, string orderby, string param1 = "", string param2 = "", string param3 = "", string param4 = "", string param5 = "")
        {
            SqlDataAdapter da;
            SqlConnection dbConn;
            SqlCommand cmd;
            DataSet ds;
            DataTable dt;
            int totalCount = 0;

            GridEntity<T> result = new GridEntity<T>();
            dbConn = new SqlConnection(ConnectionString);
            dbConn.OpenAsync();
            try
            {
                cmd = new SqlCommand(ProcName, dbConn);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.Add(new SqlParameter("@CallType", CallType));
                cmd.Parameters.Add(new SqlParameter("@skip", gridOption.skip));
                cmd.Parameters.Add(new SqlParameter("@take ", gridOption.take));
                cmd.Parameters.Add(new SqlParameter("@orderby", orderby.Trim()));
                cmd.Parameters.Add(new SqlParameter("@param1", param1));
                cmd.Parameters.Add(new SqlParameter("@param2", param2));
                cmd.Parameters.Add(new SqlParameter("@param3", param3));
                cmd.Parameters.Add(new SqlParameter("@param4", param4));
                cmd.Parameters.Add(new SqlParameter("@param5", param5));
                //cmd.Parameters.Add(new SqlParameter("@param6", param6));
                da = new SqlDataAdapter(cmd);
                ds = new DataSet();
                da.Fill(ds);
                //dbConn.Close();

                dt = ds.Tables[1];
                totalCount = Convert.ToInt32(ds.Tables[0].Rows[0]["TotalCount"]);
                var dataList = (List<T>)ListConversion.ConvertTo<T>(dt);
                result = new GridResult<T>().Data(dataList, totalCount);
                //return result;
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
            finally
            {
                dbConn.CloseAsync();
            }
            return result;
        }
            
        public static async Task<GridEntity<T>> GetGridDataAnyConStr(string conStr, GridOptions gridOption, string ProcName, string CallType, string orderby,
                                                         string param1 = "", string param2 = "", string param3 = "", string param4 = "", string param5 = "",
                                                         string param6 = "", string param7 = "", string param8 = "", string param9 = "", string param10 = "")
        {
            SqlDataAdapter da;
            SqlConnection dbConn;
            SqlCommand cmd;
            DataSet ds;
            DataTable dt;
            int totalCount = 0;

            GridEntity<T> result = new GridEntity<T>();
            dbConn = new SqlConnection(conStr);
            try
            {
                dbConn = new SqlConnection(conStr);
                await dbConn.OpenAsync();
                cmd = new SqlCommand(ProcName, dbConn);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.Add(new SqlParameter("@CallType", CallType));
                cmd.Parameters.Add(new SqlParameter("@skip", gridOption.skip));
                cmd.Parameters.Add(new SqlParameter("@take ", gridOption.take));
                cmd.Parameters.Add(new SqlParameter("@orderby", orderby.Trim()));
                cmd.Parameters.Add(new SqlParameter("@Desc1", param1));
                cmd.Parameters.Add(new SqlParameter("@Desc2", param2));
                cmd.Parameters.Add(new SqlParameter("@Desc3", param3));
                cmd.Parameters.Add(new SqlParameter("@Desc4", param4));
                cmd.Parameters.Add(new SqlParameter("@Desc5", param5));
                cmd.Parameters.Add(new SqlParameter("@Desc6", param6));
                cmd.Parameters.Add(new SqlParameter("@Desc7", param7));
                cmd.Parameters.Add(new SqlParameter("@Desc8", param8));
                cmd.Parameters.Add(new SqlParameter("@Desc9", param9));
                cmd.Parameters.Add(new SqlParameter("@Desc10", param10));
                da = new SqlDataAdapter(cmd);
                ds = new DataSet();
                da.Fill(ds);
                //await dbConn.CloseAsync();

                dt = ds.Tables[1];
                totalCount = Convert.ToInt32(ds.Tables[0].Rows[0]["TotalCount"]);
                var dataList = (List<T>)ListConversion.ConvertTo<T>(dt);
               result = new GridResult<T>().Data(dataList, totalCount);
            }
            catch (Exception ex)
            {
               // await dbConn.CloseAsync();
                throw new Exception(ex.Message);
            }
            finally
            {
                await dbConn.CloseAsync();
            }
            return result;
        }


        public async Task<GridEntity<T>> GetGridDataAnyConStrNotStatic(string conStr, GridOptions gridOption, string ProcName, string CallType, string orderby,
                                                         string param1 = "", string param2 = "", string param3 = "", string param4 = "", string param5 = "",
                                                         string param6 = "", string param7 = "", string param8 = "", string param9 = "", string param10 = "")
        {
             SqlDataAdapter da;
             //SqlConnection dbConn;
             SqlCommand cmd;
             DataSet ds;
             DataTable dt;
             int totalCount = 0;
            GridEntity<T> result = new GridEntity<T>();
            try
            {
                using (var con = new SqlConnection(conStr))
                {
                    await con.OpenAsync();
                    cmd = new SqlCommand(ProcName, con);
                    cmd.CommandType = CommandType.StoredProcedure;
                    cmd.Parameters.Add(new SqlParameter("@CallType", CallType));
                    cmd.Parameters.Add(new SqlParameter("@skip", gridOption.skip));
                    cmd.Parameters.Add(new SqlParameter("@take ", gridOption.take));
                    cmd.Parameters.Add(new SqlParameter("@orderby", orderby.Trim()));
                    cmd.Parameters.Add(new SqlParameter("@Desc1", param1));
                    cmd.Parameters.Add(new SqlParameter("@Desc2", param2));
                    cmd.Parameters.Add(new SqlParameter("@Desc3", param3));
                    cmd.Parameters.Add(new SqlParameter("@Desc4", param4));
                    cmd.Parameters.Add(new SqlParameter("@Desc5", param5));
                    cmd.Parameters.Add(new SqlParameter("@Desc6", param6));
                    cmd.Parameters.Add(new SqlParameter("@Desc7", param7));
                    cmd.Parameters.Add(new SqlParameter("@Desc8", param8));
                    cmd.Parameters.Add(new SqlParameter("@Desc9", param9));
                    cmd.Parameters.Add(new SqlParameter("@Desc10", param10));
                    da = new SqlDataAdapter(cmd);
                    ds = new DataSet();
                    da.Fill(ds); 
                    dt = ds.Tables[1];
                    totalCount = Convert.ToInt32(ds.Tables[0].Rows[0]["TotalCount"]);
                    var dataList = (List<T>)ListConversion.ConvertTo<T>(dt);
                    result = new GridResult<T>().Data(dataList, totalCount);
                    await con.CloseAsync();
                }
            }
            catch (Exception ex)
            {
                // await dbConn.CloseAsync();
                throw new Exception(ex.Message);
            }
            finally
            {
               // await dbConn.CloseAsync();
            }

            return result;
        }
    }
}

