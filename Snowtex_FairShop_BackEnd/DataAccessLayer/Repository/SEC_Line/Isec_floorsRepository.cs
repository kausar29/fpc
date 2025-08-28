using BusinessDataModel.Entities;
using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Text;

namespace RepositoryLayer.Repository.SEC_Line
{
    public partial interface Isec_linesRepository
    {
        string AddUpdate(sec_bu_lineEntity sec_lines);
        List<sec_bu_lineEntity> GetByID(string id);
        string Delete(sec_bu_lineEntity sec_companys);
        GridEntity<sec_bu_lineEntity> GetGrid(GridOptions options, string param1);
    }
}
