# define a function to get dictionary from id
def init():
    global dlist_all_pts
    global bin_list
    dlist_all_pts = []
    bin_list = []


def id_to_dict(id, list_of_dict):
    return list(filter(lambda u: u['id'] == id, list_of_dict))[0]


def idlist_to_dlist(idlist, dlist):
    sub_dlist=[]
    for id in idlist:
        sub_dlist.append(id_to_dict(id,dlist))
    return sub_dlist


def dlist_to_idlist(dlist):
    idlist=[]
    for dict in dlist:
        idlist.append(dict['id'])
    return idlist


# define a function to get list of dictionaries of this_bin
def get_bin_dlist(this_bin, list_of_dict):
    return list(filter(lambda u: u['alloc_bin'] == this_bin, list_of_dict))


def separate_bin_list(bin_list, dlist):
    if len(get_bin_dlist(bin_list[0], dlist)) < len(get_bin_dlist(bin_list[1], dlist)):
        small_bin_list = get_bin_dlist(bin_list[0], dlist)
        large_bin_list = get_bin_dlist(bin_list[1], dlist)
    else:
        small_bin_list = get_bin_dlist(bin_list[1], dlist)
        large_bin_list = get_bin_dlist(bin_list[0], dlist)
    return small_bin_list, large_bin_list